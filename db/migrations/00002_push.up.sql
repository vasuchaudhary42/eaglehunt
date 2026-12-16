-- Daily review reminders: one row per device that turned them on. Safe to run twice.
CREATE TABLE IF NOT EXISTS push_subscriptions (
  endpoint    text PRIMARY KEY,            -- the browser's push address
  profile_id  uuid NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,
  p256dh      text NOT NULL,               -- the browser's public key, for encrypting the message
  auth        text NOT NULL,               -- the browser's auth secret
  hour        smallint NOT NULL,           -- local hour of the reminder, 0-23
  tz_offset   integer NOT NULL,            -- minutes, as JavaScript's getTimezoneOffset() (India: -330)
  last_sent   date,                        -- local date of the last check, so a day is handled once
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS push_subscriptions_profile ON push_subscriptions (profile_id);
