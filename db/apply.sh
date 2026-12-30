#!/bin/bash
# Brings the database up to date: runs every migration in order (each is safe to run twice), then prints a one-time link
# to make the admin account, while it has no MPIN yet. The owner runs this in their own terminal; the connection string is typed hidden, or read from .env.production.
#   bash db/apply.sh            migrations, and the link while the admin has no MPIN
#   bash db/apply.sh --admin    the same, and a new link to set the admin's MPIN again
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
# The owner's account (the admin) needs a phone, an email and an MPIN. They are typed on the site, not here: this makes a
# one-time code for that page. A new code is also the way back in when the admin's MPIN is forgotten.
if [ "$(run -At -c 'SELECT mpin_hash IS NULL FROM profiles WHERE is_owner')" = t ] || [ "${1:-}" = --admin ]; then
  CODE=$(od -An -N12 -tx1 /dev/urandom | tr -d ' \n' | sed 's/......../&-/g; s/-$//')
  run -v code="$CODE" <<'SQL'
UPDATE profiles SET setup_hash = encode(sha256(convert_to(:'code', 'UTF8')), 'hex'), setup_until = now() + interval '1 day' WHERE is_owner;
SQL
  echo
  echo "Make the admin account on this page (the code works once, for one day; keep it to yourself):"
  echo "  ${SITE:-https://eaglehunt.vasuchaudhary42.workers.dev}/login.html#setup=$CODE"
fi
echo "Done."
