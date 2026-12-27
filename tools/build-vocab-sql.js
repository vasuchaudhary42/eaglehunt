// Writes db/migrations/00004_vocab.up.sql from db/vocab.json: the tables and every word, in one file to run.
//   node tools/build-vocab-sql.js          write the file
//   node tools/build-vocab-sql.js --check  fail when the file is not up to date (tools/check.js english runs this)
// db/vocab.json is only the first filling of the database. Once it has run, the database is the one source of the words:
// change or add a word there (see db/README.md), not here. A later batch of words is a new migration, not a change to this one.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'db/migrations/00004_vocab.up.sql');
const { sets, words } = JSON.parse(fs.readFileSync(path.join(ROOT, 'db/vocab.json'), 'utf8'));
const lines = a => a.map(x => JSON.stringify(x)).join(',\n');
const text = JSON.stringify([sets, words]); if (text.includes('$vocab$')) throw new Error('the marker is used in the text');
const sql = `-- The vocabulary of the English course: every word and phrase the app shows comes from here (GET /api/vocab).
-- Made by tools/build-vocab-sql.js. Safe to run twice: a word that is already there is left as it is, edits included.
-- What a learner does with a word (learning, known, removed, own words, own sentences) is not here: it is in
-- unit_progress and notes, one row per learner.
CREATE TABLE IF NOT EXISTS vocab_sets (
  id          text PRIMARY KEY,
  list        text NOT NULL,                 -- phrases, work, global, people, strong, life, reading, slang (EN.BANK_LISTS)
  name        text NOT NULL,
  why         text NOT NULL DEFAULT '',
  sort        integer NOT NULL DEFAULT 0,
  updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS vocab_words (
  id          text PRIMARY KEY,              -- made from the word: lower case, hyphens. Saved progress uses it, so never change it
  word        text NOT NULL,
  meaning     text NOT NULL,
  examples    jsonb NOT NULL DEFAULT '[]',   -- a list of sentences; the first is shown in the lists
  shelf       text,                          -- words or phrases: the list it is shown in. Empty: not shown
  topic       text,                          -- Work, Daily life, Slang ...
  level       smallint,                      -- 1 must know, 2 useful, 3 advanced
  rank        integer,                       -- its place in the list; also the order in which new words are given
  is_active   boolean NOT NULL DEFAULT true, -- false: never sent to the app
  set_id      text REFERENCES vocab_sets (id),
  sort        integer NOT NULL DEFAULT 0,    -- its place in the set
  extra       jsonb NOT NULL DEFAULT '{}',   -- pos, note, pr (sound), f (the form used in the examples), also, opts, say, wrong, alt, use
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);
-- A change made by hand must reach the devices: they compare the newest updated_at.
CREATE OR REPLACE FUNCTION vocab_touch() RETURNS trigger LANGUAGE plpgsql AS $f$ BEGIN NEW.updated_at := now(); RETURN NEW; END $f$;
DROP TRIGGER IF EXISTS vocab_words_touch ON vocab_words;
CREATE TRIGGER vocab_words_touch BEFORE UPDATE ON vocab_words FOR EACH ROW EXECUTE FUNCTION vocab_touch();
DROP TRIGGER IF EXISTS vocab_sets_touch ON vocab_sets;
CREATE TRIGGER vocab_sets_touch BEFORE UPDATE ON vocab_sets FOR EACH ROW EXECUTE FUNCTION vocab_touch();

INSERT INTO vocab_sets (id, list, name, why, sort)
SELECT x->>'id', x->>'list', x->>'name', coalesce(x->>'why', ''), n
FROM jsonb_array_elements($vocab$[
${lines(sets)}
]$vocab$::jsonb) WITH ORDINALITY AS t(x, n)
ON CONFLICT (id) DO NOTHING;

INSERT INTO vocab_words (id, word, meaning, examples, shelf, topic, level, rank, set_id, sort, extra)
SELECT x->>'id', x->>'w', x->>'m', coalesce(x->'ex', '[]'), x->>'shelf', x->>'topic', (x->>'level')::smallint, (x->>'rank')::integer, x->>'set', n,
       x - ARRAY['id', 'w', 'm', 'ex', 'shelf', 'topic', 'level', 'rank', 'set']
FROM jsonb_array_elements($vocab$[
${lines(words)}
]$vocab$::jsonb) WITH ORDINALITY AS t(x, n)
ON CONFLICT (id) DO NOTHING;
`;
if (process.argv.includes('--check')) {
  if (!fs.existsSync(OUT) || fs.readFileSync(OUT, 'utf8') !== sql) { console.error('db/migrations/00004_vocab.up.sql is out of date: node tools/build-vocab-sql.js'); process.exit(1); }
} else { fs.writeFileSync(OUT, sql); console.log(`${sets.length} sets, ${words.length} words, ${Math.round(sql.length / 1024)} KB`); }
