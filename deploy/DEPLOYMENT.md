# Phase 10 — Ubuntu VPS Production Deployment Guide (`sokphal.site`)

## Server Details
- **VPS IP:** `72.60.74.35`
- **Domain:** `https://sokphal.site`
- **Repository:** `https://github.com/sophal111323/aboutME.git`
- **Stack:** Ubuntu LTS + Node.js 22 + PostgreSQL + Next.js Standalone + PM2 + Nginx + Let's Encrypt SSL

---

## One-Command Automated Setup (on VPS as `root`)

SSH into your VPS:
```bash
ssh root@72.60.74.35
```

Clone and run the automated provisioning script:
```bash
git clone https://github.com/sophal111323/aboutME.git /var/www/sokphal.site
cd /var/www/sokphal.site
chmod +x deploy/setup-vps.sh
./deploy/setup-vps.sh
```

## What `setup-vps.sh` Configures Automatically
1. Installs **Node.js 22 LTS**, **PM2**, **PostgreSQL**, **Nginx**, **Certbot**, and **UFW Firewall** (`22`, `80`, `443` only).
2. Creates a dedicated least-privilege PostgreSQL user (`portfolio_user`) and `portfolio_db` database.
3. Generates a cryptographically strong 32-byte `AUTH_SECRET` in `/var/www/sokphal.site/.env` (`chmod 600`) with `ADMIN_ENABLED="false"`.
4. Runs `npm ci`, `npx prisma generate`, `npx prisma db push`, `npm run db:seed`, and `npm run build` (`output: "standalone"`).
5. Starts the app via PM2 ([ecosystem.config.js](../ecosystem.config.js)) bound to `127.0.0.1:3000` with `pm2-logrotate`.
6. Configures Nginx reverse proxy ([nginx-sokphal.site.conf](./nginx-sokphal.site.conf)) and issues free **HTTPS SSL** certificates via Let's Encrypt (`certbot`).
7. Schedules daily `03:00` compressed PostgreSQL backups ([backup-postgres.sh](./backup-postgres.sh)) with 14-day retention.

---

## Updating Production After Future Git Pushes

```bash
cd /var/www/sokphal.site
git pull origin main
npm ci
npx prisma generate
npx prisma db push
npm run build
cp -r public .next/standalone/public
cp -r .next/static .next/standalone/.next/static
cp .env .next/standalone/.env
pm2 restart sokphal-portfolio
```

## Monitoring & Health Commands
```bash
pm2 status
pm2 logs sokphal-portfolio --lines 50
curl -s https://sokphal.site/api/health
systemctl status nginx postgresql
```
