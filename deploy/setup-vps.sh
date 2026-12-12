#!/usr/bin/env bash
set -euo pipefail

DOMAIN="sokphal.site"
APP_DIR="/var/www/sokphal.site"
REPO_URL="https://github.com/sophal111323/aboutME.git"
DB_NAME="portfolio_db"
DB_USER="portfolio_user"
ADMIN_EMAIL="${ADMIN_EMAIL:-kanhatepi2011@gmail.com}"

echo "==> [1/9] Updating system packages..."
export DEBIAN_FRONTEND=noninteractive
apt-get update -y
apt-get install -y curl git gnupg ca-certificates ufw nginx certbot python3-certbot-nginx postgresql postgresql-contrib

echo "==> [2/9] Installing Node.js 22 LTS & PM2..."
if ! command -v node >/dev/null 2>&1 || [[ "$(node -v | cut -d. -f1)" != "v22" ]]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi
npm install -g pm2
mkdir -p /var/log/pm2

echo "==> [3/9] Configuring UFW firewall..."
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw --force enable

echo "==> [4/9] Configuring PostgreSQL database..."
systemctl enable postgresql
systemctl start postgresql

DB_PASS=$(openssl rand -hex 20)
if [ -f "$APP_DIR/.env" ]; then
  EXISTING_DB_URL=$(grep '^DATABASE_URL=' "$APP_DIR/.env" | cut -d'"' -f2 || true)
fi

if [ -z "${EXISTING_DB_URL:-}" ]; then
  sudo -u postgres psql -tc "SELECT 1 FROM pg_roles WHERE rolname='${DB_USER}'" | grep -q 1 || \
    sudo -u postgres psql -c "CREATE USER ${DB_USER} WITH PASSWORD '${DB_PASS}';"
  sudo -u postgres psql -tc "SELECT 1 FROM pg_database WHERE datname='${DB_NAME}'" | grep -q 1 || \
    sudo -u postgres psql -c "CREATE DATABASE ${DB_NAME} OWNER ${DB_USER};"
  sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE ${DB_NAME} TO ${DB_USER};"
  DATABASE_URL="postgresql://${DB_USER}:${DB_PASS}@127.0.0.1:5432/${DB_NAME}?schema=public"
else
  DATABASE_URL="$EXISTING_DB_URL"
fi

echo "==> [5/9] Cloning / updating repository..."
mkdir -p /var/www
if [ -d "$APP_DIR/.git" ]; then
  cd "$APP_DIR"
  git fetch origin
  git reset --hard origin/main
else
  rm -rf "$APP_DIR"
  git clone "$REPO_URL" "$APP_DIR"
  cd "$APP_DIR"
fi

echo "==> [6/9] Writing production .env..."
if [ ! -f "$APP_DIR/.env" ]; then
  AUTH_SECRET=$(openssl rand -base64 32)
  ADMIN_PASS=$(openssl rand -base64 16)
  cat > "$APP_DIR/.env" <<EOF
NODE_ENV="production"
DATABASE_URL="${DATABASE_URL}"
AUTH_SECRET="${AUTH_SECRET}"
AUTH_URL="https://${DOMAIN}"
ADMIN_ENABLED="false"
ADMIN_EMAIL="${ADMIN_EMAIL}"
ADMIN_PASSWORD="${ADMIN_PASS}"
ADMIN_NAME="Sokphal.site"
GITHUB_USERNAME="sophal-dev"
GITHUB_TOKEN=""
NEXT_PUBLIC_SITE_URL="https://${DOMAIN}"
EOF
  chmod 600 "$APP_DIR/.env"
fi

echo "==> [7/9] Installing dependencies, migrating DB & building Next.js..."
npm ci
npx prisma generate
npx prisma db push
npm run db:seed
npm run build

# Copy public & static assets into standalone bundle
cp -r public .next/standalone/public
cp -r .next/static .next/standalone/.next/static
cp .env .next/standalone/.env

echo "==> [8/9] Starting PM2 process & log rotation..."
pm2 delete sokphal-portfolio >/dev/null 2>&1 || true
pm2 start ecosystem.config.js
pm2 save
pm2 startup systemd -u root --hp /root >/dev/null 2>&1 || true
pm2 install pm2-logrotate || true

echo "==> [9/9] Configuring Nginx, SSL (Let's Encrypt) & daily DB backups..."
cp "$APP_DIR/deploy/nginx-sokphal.site.conf" "/etc/nginx/sites-available/${DOMAIN}"
ln -sf "/etc/nginx/sites-available/${DOMAIN}" "/etc/nginx/sites-enabled/${DOMAIN}"
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx

certbot --nginx -d "${DOMAIN}" -d "www.${DOMAIN}" --non-interactive --agree-tos -m "${ADMIN_EMAIL}" --redirect || \
  certbot --nginx -d "${DOMAIN}" --non-interactive --agree-tos -m "${ADMIN_EMAIL}" --redirect

chmod +x "$APP_DIR/deploy/backup-postgres.sh"
(crontab -l 2>/dev/null | grep -v "backup-postgres.sh"; echo "0 3 * * * ${APP_DIR}/deploy/backup-postgres.sh >> /var/log/pg-backup.log 2>&1") | crontab -

echo "============================================================"
echo " Deployment Complete!"
echo " Live URL: https://${DOMAIN}"
echo " Health:   curl -s https://${DOMAIN}/api/health"
echo " PM2:      pm2 status && pm2 logs sokphal-portfolio"
echo "============================================================"
