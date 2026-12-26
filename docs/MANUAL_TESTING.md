# Manual Testing Readiness Guide — Hamza Mosque Portal

## 1. Local Setup
1. Ensure **Node.js 26** is installed.
2. Copy `.env.example` to `.env.local` and set `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `SESSION_SECRET` (32+ chars), and `YOUTUBE_CHANNEL_ID`.
3. Install dependencies and prepare the database:
   ```bash
   npm install
   npx drizzle-kit generate --name initial
   npx tsx scripts/seed-dev.ts
   ```
4. Start the app in Istanbul time:
   ```bash
   TZ=Europe/Istanbul npm run dev
   ```

## 2. Verification Scenarios

### Scenario 1: Multilingual RTL/LTR & Arabic Fallback
- Visit `/` → confirm Arabic loads in RTL (`dir="rtl"`).
- Switch to `TR` (`/tr`) and `EN` (`/en`) → confirm LTR (`dir="ltr"`) and the active route path is preserved.
- Omit a Turkish/English field on a test event → confirm Arabic text renders as fallback.

### Scenario 2: Prayer Times & Iqama Offsets
- Verify the Home Prayer Times card shows Gregorian + Hijri dates, 5 gold Iqama times, and no Iqama for Sunrise.
- Log in to `/admin/settings`, update Fajr offset (e.g. `30` → `25`), save, and reload `/` to confirm immediate update.

### Scenario 3: Guest Events Lifecycle, Precedence & `.ics`
- Confirm `/` and `/links` show **only** the nearest upcoming published event.
- Confirm `/programs` lists **all** upcoming published events and archives events older than 2 hours past start time.
- Click **Add to Calendar (.ics)** and confirm the file downloads with `TZID=Europe/Istanbul`.

### Scenario 4: Weekly Lecture Series & YouTube RSS
- In `/admin/series`, toggle a series between `Active`, `Paused`, and `Hidden`.
- Confirm `Hidden` series vanish from public pages and `Paused` series display a badge.

### Scenario 5: Services Pre-Fill & KVKK Deletion
- On `/services`, click **Apply for Ijazah** → confirm `/contact?category=Ijazah` pre-selects `Ijazah`.
- Submit a test request, confirm it appears in `/admin/submissions`, update status, then permanently delete it.

### Scenario 6: WebP Image Upload & Streaming
- In `/admin/events`, upload a JPEG/PNG speaker image.
- Confirm it previews via `/api/uploads/<uuid>.webp` and displays on public event cards.
