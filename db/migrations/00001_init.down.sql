-- Undo 00001_init. Deletes all saved progress. Safe to run twice.
DROP VIEW IF EXISTS daily_activity;
DROP TABLE IF EXISTS answers;
DROP TABLE IF EXISTS practice_rounds;
DROP TABLE IF EXISTS attempts;
DROP TABLE IF EXISTS notes;
DROP TABLE IF EXISTS unit_progress;
DROP TABLE IF EXISTS profiles;
