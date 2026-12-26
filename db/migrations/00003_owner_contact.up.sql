-- The owner's email and phone, for a login flow later. Safe to run twice.
-- No API route may return them while the API needs no key (openOwner in api/app.mjs). The values are set by the owner in
-- the Neon SQL editor, never written in this repo.
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS email text;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS phone text;
CREATE UNIQUE INDEX IF NOT EXISTS profiles_email_key ON profiles (lower(email));
