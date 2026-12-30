-- Undo 00005_accounts. Everyone is signed out and every MPIN is gone; the learners and their progress stay. Safe to run twice.
DROP TABLE IF EXISTS auth_limits;
DROP TABLE IF EXISTS sessions;
DROP INDEX IF EXISTS profiles_created;
DROP INDEX IF EXISTS profiles_phone_key;
ALTER TABLE profiles DROP CONSTRAINT IF EXISTS profiles_role_check;
ALTER TABLE profiles DROP COLUMN IF EXISTS setup_until;
ALTER TABLE profiles DROP COLUMN IF EXISTS setup_hash;
ALTER TABLE profiles DROP COLUMN IF EXISTS last_seen_at;
ALTER TABLE profiles DROP COLUMN IF EXISTS mpin_set_at;
ALTER TABLE profiles DROP COLUMN IF EXISTS mpin_hash;
ALTER TABLE profiles DROP COLUMN IF EXISTS created_by;
ALTER TABLE profiles DROP COLUMN IF EXISTS is_active;
ALTER TABLE profiles DROP COLUMN IF EXISTS role;
