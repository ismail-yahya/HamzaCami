#!/bin/sh
set -e

# Sample daily cron entry (03:15 Istanbul time):
# 15 3 * * * /srv/hamza/scripts/backup-data.sh >> /var/log/hamza-backup.log 2>&1

DATA_DIR="${DATA_DIR:-/srv/hamza/data}"
BACKUP_DIR="${BACKUP_DIR:-/srv/hamza/backups}"
DATE="$(date -u +%Y%m%d-%H%M%S)"

mkdir -p "$BACKUP_DIR"

sqlite3 "${DATA_DIR}/hamza.db" ".backup '${BACKUP_DIR}/hamza-${DATE}.db'"
tar -czf "${BACKUP_DIR}/uploads-${DATE}.tar.gz" -C "${DATA_DIR}" uploads

find "$BACKUP_DIR" -type f \( -name 'hamza-*.db' -o -name 'uploads-*.tar.gz' \) -mtime +14 -delete

echo "Backup completed: ${BACKUP_DIR}/hamza-${DATE}.db"
