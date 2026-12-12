#!/usr/bin/env bash
set -euo pipefail

BACKUP_DIR="/var/backups/postgresql/sokphal"
DB_NAME="portfolio_db"
DB_USER="portfolio_user"
RETENTION_DAYS=14
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")

mkdir -p "$BACKUP_DIR"
chmod 700 "$BACKUP_DIR"

pg_dump -U "$DB_USER" -h 127.0.0.1 "$DB_NAME" | gzip > "$BACKUP_DIR/${DB_NAME}_${TIMESTAMP}.sql.gz"

# Remove backups older than RETENTION_DAYS
find "$BACKUP_DIR" -type f -name "*.sql.gz" -mtime +"$RETENTION_DAYS" -delete

echo "[$(date -Iseconds)] Backup completed: ${DB_NAME}_${TIMESTAMP}.sql.gz"
