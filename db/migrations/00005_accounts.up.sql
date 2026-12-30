-- Accounts: every learner is a row of profiles with a phone, an email and a 4-digit MPIN. Safe to run twice, and safe
-- while the older API (one owner, no login) is still live: it only adds.
-- The MPIN itself is never stored: mpin_hash is an HMAC made by the API with a secret that is not in the database.
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS role text NOT NULL DEFAULT 'user';            -- user or admin
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS is_active boolean NOT NULL DEFAULT true;       -- false: blocked by the admin
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS created_by text NOT NULL DEFAULT 'self';       -- self (registered) or admin
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS mpin_hash text;                                -- null: cannot sign in yet
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS mpin_set_at timestamptz;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS last_seen_at timestamptz;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS setup_hash text;                               -- the owner's one-time set-up code (db/apply.sh), as SHA-256
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS setup_until timestamptz;
ALTER TABLE profiles DROP CONSTRAINT IF EXISTS profiles_role_check;
ALTER TABLE profiles ADD CONSTRAINT profiles_role_check CHECK (role IN ('user', 'admin'));
UPDATE profiles SET role = 'admin' WHERE is_owner AND role <> 'admin';
-- Phones are kept in one form, +<country><number>, so that one person cannot register twice with two spellings.
UPDATE profiles SET phone = '+91' || right(regexp_replace(phone, '\D', '', 'g'), 10)
  WHERE is_owner AND phone IS NOT NULL AND phone !~ '^\+' AND regexp_replace(phone, '\D', '', 'g') ~ '^(0|91)?[6-9]\d{9}$';
CREATE UNIQUE INDEX IF NOT EXISTS profiles_phone_key ON profiles (phone);
CREATE INDEX IF NOT EXISTS profiles_created ON profiles (created_at DESC);

-- One row per signed-in browser. Only the SHA-256 of the token is kept, so a copy of this table signs nobody in.
CREATE TABLE IF NOT EXISTS sessions (
  token_hash  text PRIMARY KEY,
  profile_id  uuid NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,
  created_at  timestamptz NOT NULL DEFAULT now(),
  last_used   timestamptz NOT NULL DEFAULT now(),
  expires_at  timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_profile ON sessions (profile_id);

-- Counts of tries, so that a 4-digit MPIN cannot be guessed: per account, and per network address (kept as an HMAC).
CREATE TABLE IF NOT EXISTS auth_limits (
  key          text PRIMARY KEY,
  tries        integer NOT NULL DEFAULT 1,
  started_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now(),
  locked_until timestamptz
);
