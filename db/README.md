# db

PostgreSQL migrations in `migrations/`, as numbered pairs: `00001_init.up.sql` and `00001_init.down.sql`.
Every file is safe to run twice (`IF NOT EXISTS`, `ON CONFLICT DO NOTHING`, `DROP ... IF EXISTS`).

Bring the database up to date (the owner runs this in a terminal; it asks for the connection string, hidden, and never saves it):

    bash db/apply.sh

**Run it before the code that needs it goes live.** It can be run again at any time. While the admin has no MPIN it also prints a one-time
link for making the admin account; `bash db/apply.sh --admin` prints a new link when the admin's MPIN is forgotten.

The tables and why each exists: `docs/ECOSYSTEM.md`, section 5.

## The English vocabulary

Every word and phrase the English course shows is a row of `vocab_words`; the app holds none. `db/vocab.json` was the first filling
(`tools/build-vocab-sql.js` makes `00004_vocab.up.sql` from it). After that **the database is the source**: a change there reaches
every device the next time the app opens (`GET /api/vocab` compares the newest `updated_at`, which a trigger keeps). Running the
migration again never overwrites an edit. In the Neon SQL editor:

```sql
-- add a word (id: the word in lower case, spaces as hyphens; never change an id, saved progress uses it)
INSERT INTO vocab_words (id, word, meaning, examples, shelf, topic, level, rank)
VALUES ('ballpark-figure', 'ballpark figure', 'a rough number, not exact', '["Give me a ballpark figure for the cost."]', 'phrases', 'Phrases', 2, 2000);
-- change one
UPDATE vocab_words SET meaning = 'a rough guess at a number' WHERE id = 'ballpark-figure';
-- hide one (do not DELETE it: saved progress points to it)
UPDATE vocab_words SET is_active = false WHERE id = 'ballpark-figure';
```

`shelf` is `words` or `phrases`; a row without it is not listed but still comes back in reviews.
