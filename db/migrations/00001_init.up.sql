-- EagleHunt: first schema. Safe to run twice.
-- Course content never lives here: only what the learner did. Every table carries `course`,
-- so a new course needs no new table. Rows a device sends keep the device's own ids and
-- times; `changed_at` is the server's clock and is what GET /api/sync?since= reads.

CREATE TABLE IF NOT EXISTS profiles (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  is_owner    boolean NOT NULL DEFAULT false,
  name        text NOT NULL DEFAULT 'Me',
  target_date date,                         -- interview date, for the countdown
  daily_goal  integer NOT NULL DEFAULT 3,   -- units a day
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);
-- One owner. Another person later is just another row.
CREATE UNIQUE INDEX IF NOT EXISTS profiles_one_owner ON profiles ((true)) WHERE is_owner;
INSERT INTO profiles (id, is_owner) VALUES ('00000000-0000-4000-8000-000000000001', true)
  ON CONFLICT DO NOTHING;

-- Latest state of one unit (a DSA problem, later a SQL exercise, ...). The newer change wins.
CREATE TABLE IF NOT EXISTS unit_progress (
  profile_id  uuid NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,
  course      text NOT NULL,
  unit        text NOT NULL,
  status      text NOT NULL,                -- e.g. open, solved; checked by the API, not here
  first_done  date,                         -- the learner's own date
  next_review date,
  state       jsonb NOT NULL DEFAULT '{}',  -- the device's full record for the unit
  updated_at  timestamptz NOT NULL,         -- when the device made the change
  changed_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (profile_id, course, unit)
);
CREATE INDEX IF NOT EXISTS unit_progress_changed ON unit_progress (profile_id, changed_at);
CREATE INDEX IF NOT EXISTS unit_progress_review ON unit_progress (profile_id, next_review) WHERE next_review IS NOT NULL;

-- Free text per unit: the mistake log.
CREATE TABLE IF NOT EXISTS notes (
  profile_id  uuid NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,
  course      text NOT NULL,
  unit        text NOT NULL,
  body        text NOT NULL DEFAULT '',
  updated_at  timestamptz NOT NULL,
  changed_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (profile_id, course, unit)
);
CREATE INDEX IF NOT EXISTS notes_changed ON notes (profile_id, changed_at);

-- The three event tables below are only ever added to. The device makes the id,
-- so sending the same event twice stores it once.

-- One try at a unit.
CREATE TABLE IF NOT EXISTS attempts (
  id          uuid PRIMARY KEY,
  profile_id  uuid NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,
  course      text NOT NULL,
  unit        text NOT NULL,
  day         date NOT NULL,                -- the learner's own date
  at          timestamptz NOT NULL,
  minutes     integer,
  result      text,                         -- alone, hints, solution, gave_up
  mode        text,                         -- learn, review, practice
  data        jsonb NOT NULL DEFAULT '{}',
  changed_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS attempts_changed ON attempts (profile_id, changed_at);

-- A timed round with the method hidden (DSA: interview mode).
CREATE TABLE IF NOT EXISTS practice_rounds (
  id           uuid PRIMARY KEY,
  profile_id   uuid NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,
  course       text NOT NULL,
  unit         text NOT NULL,
  day          date NOT NULL,
  at           timestamptz NOT NULL,
  chosen       text,                        -- the method the learner picked
  method_right boolean,
  solved       boolean,
  seconds      integer,
  data         jsonb NOT NULL DEFAULT '{}',
  changed_at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS practice_rounds_changed ON practice_rounds (profile_id, changed_at);

-- One answer to a quiz, drill or "predict first" question.
CREATE TABLE IF NOT EXISTS answers (
  id          uuid PRIMARY KEY,
  profile_id  uuid NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,
  course      text NOT NULL,
  unit        text NOT NULL,
  day         date NOT NULL,
  at          timestamptz NOT NULL,
  kind        text,                         -- quiz, drill, predict
  is_right    boolean,
  data        jsonb NOT NULL DEFAULT '{}',
  changed_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS answers_changed ON answers (profile_id, changed_at);

-- Per day, worked out from the events, so it can never disagree with them.
CREATE OR REPLACE VIEW daily_activity AS
SELECT profile_id, day,
       count(DISTINCT course || '/' || unit) FILTER (WHERE src = 'attempt')  AS units_done,
       count(*) FILTER (WHERE src = 'attempt' AND mode = 'review')            AS reviews,
       coalesce(sum(minutes), 0)                                              AS minutes,
       count(*) FILTER (WHERE src = 'round')                                  AS rounds,
       count(*) FILTER (WHERE src = 'answer')                                 AS answers
FROM (
  SELECT profile_id, day, course, unit, 'attempt' AS src, mode, minutes FROM attempts
  UNION ALL
  SELECT profile_id, day, course, unit, 'round', NULL, NULL FROM practice_rounds
  UNION ALL
  SELECT profile_id, day, course, unit, 'answer', NULL, NULL FROM answers
) e
GROUP BY profile_id, day;
