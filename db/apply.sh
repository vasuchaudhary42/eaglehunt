#!/bin/bash
# Brings the database up to date: runs every migration in order (each is safe to run twice), then asks for the owner's
# name, email and phone. The owner runs this in their own terminal; the connection string is typed hidden, or read from .env.production.
#   bash db/apply.sh
set -euo pipefail
cd "$(dirname "$0")/migrations"
PSQL=$(command -v psql || ls /opt/homebrew/opt/postgresql@*/bin/psql 2>/dev/null | tail -1 || true)
[ -n "$PSQL" ] || { echo "psql is not installed: brew install postgresql@16"; exit 1; }
# .env.production (never in git) may hold it, on one line: DATABASE_URL=postgresql://...
ENV_FILE=../../.env.production
if [ -z "${DATABASE_URL:-}" ] && [ -f "$ENV_FILE" ]; then DATABASE_URL=$(sed -n "s/^DATABASE_URL=[\"']*\([^\"']*\)[\"']*[[:space:]]*$/\1/p" "$ENV_FILE" | tail -1); fi
if [ -z "${DATABASE_URL:-}" ]; then read -rsp "Paste the Neon connection string (it stays hidden), then press Enter: " DATABASE_URL; echo; fi
run() { "$PSQL" "$DATABASE_URL" -X -q -v ON_ERROR_STOP=1 "$@"; }
for f in *.up.sql; do echo "Running $f"; run -1 -c 'SET client_min_messages = warning' -f "$f"; done
echo "Words in the database: $(run -At -c 'SELECT count(*) FROM vocab_words')"
if [ -t 0 ]; then
  echo "Your details. Press Enter to leave one as it is."
  read -rp "Name: " NAME; read -rp "Email: " EMAIL; read -rp "Phone: " PHONE
  run -v name="$NAME" -v email="$EMAIL" -v phone="$PHONE" <<'SQL'
UPDATE profiles SET name = coalesce(nullif(:'name', ''), name), email = coalesce(nullif(:'email', ''), email), phone = coalesce(nullif(:'phone', ''), phone) WHERE is_owner;
SQL
fi
echo "Done."
