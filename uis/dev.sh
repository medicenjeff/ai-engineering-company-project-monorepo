#!/bin/sh
# Runs the website (port 3000) and the backoffice (port 3001) in development mode.
# If either app exits, the other is stopped and the container exits with status 1.
set -eu

cd /app/uis/website
./node_modules/.bin/next dev --hostname 0.0.0.0 --port 3000 &
WEB_PID=$!

cd /app/uis/backoffice
./node_modules/.bin/next dev --hostname 0.0.0.0 --port 3001 &
BO_PID=$!

stop() {
  kill -TERM "$WEB_PID" "$BO_PID" 2>/dev/null || true
}
trap 'stop; wait; exit 0' INT TERM

while kill -0 "$WEB_PID" 2>/dev/null && kill -0 "$BO_PID" 2>/dev/null; do
  sleep 1
done

stop
wait
exit 1
