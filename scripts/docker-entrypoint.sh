#!/bin/sh
set -e

mkdir -p "${UPLOADS_DIR:-/app/data/uploads}" "${CACHE_DIR:-/app/data/cache}"

node /app/scripts/migrate.mjs

exec node server.js
