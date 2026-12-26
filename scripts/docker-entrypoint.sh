#!/bin/sh
set -e

mkdir -p /app/data/uploads /app/data/cache

if [ -f /app/scripts/migrate.js ]; then
  node /app/scripts/migrate.js
fi

exec node server.js
