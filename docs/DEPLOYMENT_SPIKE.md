# Pre-Deployment Verification & Spike Checklist

## 1. Prayer-Time Parity Check (Başakşehir, Istanbul)
- Source: Aladhan API (`latitude=41.0932`, `longitude=28.8020`, `method=13` Diyanet).
- Action before cutover: compare 30 days of Aladhan Method 13 output against official Diyanet Başakşehir district tables.
- If any prayer differs by more than 1 minute, add the `tune` query parameter in `src/services/integrations/prayer-time-adapter.ts`.

## 2. Production Identifiers to Confirm
- `ADMIN_USERNAME` (stored only in `/srv/hamza/.env`, `chmod 600`)
- `ADMIN_PASSWORD` (stored only in `/srv/hamza/.env`, `chmod 600`)
- `SESSION_SECRET` (random 32+ byte secret)
- `YOUTUBE_CHANNEL_ID` (official mosque YouTube channel ID)
- Official WhatsApp, phone, email, and live-translation URLs in `/admin/settings`

## 3. Stakeholder Sign-Off
- [ ] Arabic / Turkish / English KVKK disclosure copy approved by association board (`34-206-146`).
- [ ] Off-server backup destination configured for `scripts/backup-data.sh` archives.
