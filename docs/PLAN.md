# Technical Implementation Plan: Hamza Mosque & Foundation Digital Portal

## 1. Architecture Overview & Tech Stack

### 1.1 Architecture Drivers & Quality Attributes

The architecture is shaped directly by the operational, privacy, and usability constraints established in `SPEC.md` and benchmarked against proven self-hosted Next.js + SQLite standalone architectures and multilingual mosque portal patterns.

| Priority | Quality Attribute                             | Target / Requirement (from SPEC.md)                                                                                                                                                        | Architectural Implication                                                                                                                                                                                                                                                   |
| :------- | :-------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1        | **Operational Simplicity & Maintainability**  | Single non-technical administrator updating dynamic content in under 2 minutes from mobile; minimal server/maintenance footprint; zero layout corruption from edits.                       | Modular Monolith in a single Next.js container backed by embedded SQLite (WAL mode) and a single mounted data volume; structured fixed-field admin forms; static institutional copy kept in versioned i18n message files rather than CMS tables.                            |
| 2        | **Time-Zone Determinism**                     | All prayer schedules, Hijri/Gregorian dates, Maghrib-relative series times, and 2-hour post-start event archival transitions evaluate strictly in `Europe/Istanbul`.                       | Enforce `TZ=Europe/Istanbul` at container OS level and use explicit `Intl.DateTimeFormat` / IANA `Europe/Istanbul` timestamp utilities for all server/client date math rather than host or browser defaults.                                                                |
| 3        | **Multilingual Usability & RTL/LTR Fidelity** | Full support for Arabic (default, RTL), Turkish (LTR), and English (LTR) with automatic fallback to Arabic when dynamic translations are omitted.                                          | App Router `[locale]` routing via `next-intl` v4 (`src/proxy.ts`), Tailwind CSS v4 logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`) for automatic RTL/LTR mirroring, and deterministic JSON localized-field resolution helper (`resolveLocaleText`). |
| 4        | **Resilience to External Dependencies**       | Graceful degradation if external prayer-time or video feeds fail; zero full-page outages.                                                                                                  | Adapter pattern with two-tier caching (in-memory TTL + persistent JSON snapshot in `/app/data/cache/`), short outbound fetch timeouts, and React Error Boundaries per independent widget.                                                                                   |
| 5        | **KVKK Privacy & Simple Access Control**      | Protect PII in `RegistrationSubmission` (Law No. 6698), allow permanent record deletion, and gate all admin routes/mutations behind simple single-admin login/logout without complex RBAC. | Server-side session verification using an HMAC-SHA256 signed `HttpOnly; Secure; SameSite=Lax` cookie validated against `.env` credentials; strict separation between public endpoints and `/api/admin/*` endpoints; HTTPS enforced at the edge via Caddy.                   |

### 1.2 Architectural Style & Patterns

- **Dominant Style — Layered Modular Monolith:** The entire web frontend, multilingual static content, server-rendered views, REST API route handlers, media pipeline, and SQLite persistence operate within a single Next.js 16 standalone Node.js process. This eliminates inter-service network latency, removes the need for a separate database server container, and allows single-VPS hosting with near-zero operational overhead.
- **Reference-First Patterns Applied:**
  - **Repository / Data Access Layer (`src/db/repositories/*`):** Encapsulates all Drizzle ORM queries, keeping SQLite queries and localized JSON deserialization out of React components and Route Handlers.
  - **External Provider Adapter Pattern (`src/services/integrations/*`):** Abstracts external prayer-time calculation/fetching (Diyanet method via Aladhan API, swappable for direct Diyanet API) and YouTube Atom/RSS feed ingestion behind strict typed interfaces with persistent stale-fallback caching.
  - **Explicit Domain Logic Layer (`src/services/domain/*`):** Centralizes pure, deterministic rules—specifically the `startsAt + 2 hours` event lifecycle classifier, Iqama offset calculator, Maghrib-relative series time formatter, and `ar -> tr -> en` localized text fallback resolver.
  - **Dedicated Runtime Media Handler:** Following production Next.js standalone Docker best practices, runtime-uploaded images are never written into the build-time `public/` directory; instead, they are processed into WebP via `sharp`, stored on a persistent Docker volume (`/app/data/uploads/`), and streamed through an immutable-cached Route Handler (`/api/uploads/[filename]`).

### 1.3 System Context & Topology

```mermaid
graph TD
    subgraph Clients["End Users (Mobile & Desktop Browsers)"]
        Visitor["Public Visitor<br/>(AR / TR / EN)"]
        Admin["Mosque Administrator<br/>(Single Staff Account)"]
    end

    subgraph VPS["Single Linux VPS (Docker Compose)"]
        Caddy["Caddy 2.11 Reverse Proxy<br/>(Auto HTTPS / TLS for hamzacami.com)"]
        subgraph AppContainer["Next.js 16 Standalone Container (TZ=Europe/Istanbul)"]
            Proxy["src/proxy.ts<br/>(Locale Routing & Admin Guard)"]
            UI["App Router Pages & RSC<br/>(Public Portal, /links, /admin)"]
            API["Route Handlers (/api/*)<br/>(Public, Admin CRUD, Media, ICS)"]
            Domain["Domain & Integration Services<br/>(Prayer, YouTube RSS, Sharp WebP)"]
            DAL["Drizzle ORM + better-sqlite3<br/>(WAL Mode)"]
        end
        Volume[("Persistent Docker Volume (/app/data)<br/>- hamza.db (SQLite)<br/>- uploads/*.webp<br/>- cache/*.json")]
    end

    subgraph External["External Dependencies (Read-Only / Outbound Links)"]
        PrayerAPI["Aladhan API (Diyanet Method 13)<br/>Başakşehir Prayer & Hijri Data"]
        YouTubeRSS["YouTube Channel Atom/RSS Feed<br/>(No API Key Required)"]
        ExtLinks["External Destinations<br/>(Baian.ai, WhatsApp, Google Maps, Socials)"]
    end

    Visitor -->|HTTPS| Caddy
    Admin -->|HTTPS| Caddy
    Caddy -->|HTTP :3000| Proxy
    Proxy --> UI
    Proxy --> API
    UI --> Domain
    API --> Domain
    Domain --> DAL
    DAL <--> Volume
    Domain <-->|Uploads & Fallback Cache| Volume
    Domain -->|24h Cached Fetch| PrayerAPI
    Domain -->|2h Cached Fetch| YouTubeRSS
    Visitor -.->|Outbound CTAs| ExtLinks
```

### 1.4 Technology Stack & Frameworks

| Layer                    | Technology                                              | Version                                       | Rationale                                                                                                                                                   | Component Applied                  |
| :----------------------- | :------------------------------------------------------ | :-------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------- |
| **Runtime**              | Node.js LTS (`node:22-bookworm-slim`)                   | `22.x` LTS                                    | Long-term stability and native glibc prebuilt binary compatibility for `better-sqlite3` and `sharp` without Alpine musl compilation issues.                 | Docker App Container               |
| **Full-Stack Framework** | Next.js (App Router, `output: 'standalone'`)            | `16.5.x` (Active LTS)                         | Unified SSR/RSC rendering, minimal standalone Docker bundle, native `src/proxy.ts` routing, and fast Turbopack builds.                                      | Public Portal, Admin UI, API Layer |
| **Language**             | TypeScript (strict mode)                                | `5.x`                                         | End-to-end compile-time type safety across Drizzle schemas, Zod validators, `next-intl` message keys, and API contracts.                                    | Entire Codebase                    |
| **Styling**              | Tailwind CSS (`@tailwindcss/postcss`)                   | `4.3.x`                                       | CSS-first `@theme` tokens (navy/gold brand identity) and built-in logical property utilities for effortless Arabic RTL and Turkish/English LTR mirroring.   | All UI Components                  |
| **Internationalization** | `next-intl`                                             | `4.17.x`                                      | First-class Next.js 16 App Router integration, ICU formatting, typed message keys, and seamless `[locale]` routing with Arabic default.                     | Public Portal (`ar`, `tr`, `en`)   |
| **Database & ORM**       | SQLite (`better-sqlite3`) + Drizzle ORM (`drizzle-kit`) | `better-sqlite3 13.2.x`, `drizzle-orm 0.45.4` | Zero-overhead single-file embedded database with WAL concurrency, stable Drizzle 0.45 production line, type-safe SQL queries, and versioned SQL migrations. | Persistence Layer                  |
| **Validation**           | Zod                                                     | `4.6.x`                                       | Zero-dependency strict runtime validation for public registration forms, admin mutations, localized fields, and environment variables.                      | API Handlers & Forms               |
| **Media Processing**     | Sharp                                                   | `0.35.x`                                      | Validates uploaded images, strips metadata, resizes to max width `800px`, and converts to WebP to preserve fast mobile load times and disk hygiene.         | Admin Media Upload Service         |
| **Feed Parsing**         | `fast-xml-parser`                                       | `5.x`                                         | Lightweight, zero-key parsing of YouTube public Atom/RSS feeds on the server.                                                                               | Video Feed Integration             |
| **Auth**                 | Node.js native `crypto` (HMAC-SHA256 signed cookies)    | Built-in                                      | Meets `SPEC.md` single-admin simplicity without external auth services, extra database user tables, or unnecessary RBAC bloat.                              | Admin Auth Guard & Login           |
| **Infrastructure & TLS** | Docker Compose + Caddy                                  | `caddy:2.11-alpine`                           | Two-container VPS topology with automatic HTTPS/Let's Encrypt certificate issuance/renewal for `hamzacami.com` and persistent volume mounts.                | Production & Staging Hosting       |

---

## 2. Data Architecture & API Contracts

### 2.1 Physical Data Model & Schema

The physical SQLite database resides at `/app/data/hamza.db` and initializes with `PRAGMA journal_mode = WAL;`, `PRAGMA busy_timeout = 5000;`, and `PRAGMA foreign_keys = ON;`. Four physical tables implement all persistent logical entities from `SPEC.md`. Localized strings are stored as structured JSON text columns (`{"ar":"...","tr":"...","en":"..."}`) validated by Zod before persistence, avoiding multi-table join complexity while enforcing field length caps per locale.

```mermaid
erDiagram
    guest_events {
        text id PK "UUID v4"
        text title_json "JSON {ar, tr, en}"
        text speaker_name_json "JSON {ar, tr, en}"
        text short_note_json "Nullable JSON {ar, tr, en}"
        text speaker_image "Nullable filename e.g. uuid.webp"
        text starts_at_iso "ISO-8601 w/ +03:00 (Istanbul)"
        integer starts_at_epoch "Unix ms (Indexed for 2h lifecycle)"
        text recorded_video_url "Nullable URL"
        integer is_published "Boolean 0/1 (Indexed)"
        integer created_at "Unix ms"
        integer updated_at "Unix ms"
    }

    lecture_series {
        text id PK "UUID v4"
        text title_json "JSON {ar, tr, en}"
        text speaker_name_json "JSON {ar, tr, en}"
        text speaker_bio_json "Nullable JSON {ar, tr, en}"
        text description_json "JSON {ar, tr, en}"
        text cover_image "Nullable filename e.g. uuid.webp"
        text day_of_week "Enum Monday..Sunday"
        text timing_mode "AfterMaghrib | FixedTime"
        text fixed_time "Nullable HH:mm (Istanbul)"
        text recurrence "Weekly | Monthly"
        text audience_category "General | Women | Youth"
        text playlist_url "Nullable URL"
        text status "Active | Paused | Hidden (Indexed)"
        integer display_order "Integer >= 0 (Indexed)"
        integer created_at "Unix ms"
        integer updated_at "Unix ms"
    }

    registration_submissions {
        text id PK "UUID v4"
        text full_name "PII: 2-120 chars"
        text contact_info "PII: Phone or Email 5-120 chars"
        text request_category "Enum (Indexed)"
        text message "PII: 5-2000 chars"
        text status "New | Contacted | Resolved | Archived (Indexed)"
        text submitted_locale "ar | tr | en"
        integer submitted_at "Unix ms (Indexed DESC)"
    }

    site_settings {
        integer id PK "CHECK (id = 1) Singleton"
        integer fajr_iqama_offset_min "Default 30"
        integer dhuhr_iqama_offset_min "Default 10"
        integer asr_iqama_offset_min "Default 10"
        integer maghrib_iqama_offset_min "Default 10"
        integer isha_iqama_offset_min "Default 10"
        text broadcast_channel_url "URL"
        text live_translation_url "URL"
        text video_channel_url "URL"
        text map_location_url "URL"
        text contact_phone "String"
        text contact_email "Email"
        text social_links_json "JSON {instagram, facebook, tiktok, telegram}"
        text impact_stats_json "Nullable JSON {students, iftarMeals, followers, igViews, ytViews}"
        integer updated_at "Unix ms"
    }
```

#### Table Indexes & Storage Rules

1. **`guest_events`**:
   - Composite index `idx_guest_events_pub_start ON guest_events (is_published, starts_at_epoch)` — accelerates both upcoming event queries (`is_published = 1 AND starts_at_epoch >= now - 7200000 ORDER BY starts_at_epoch ASC`) and archive queries (`is_published = 1 AND starts_at_epoch < now - 7200000 ORDER BY starts_at_epoch DESC`).
2. **`lecture_series`**:
   - Composite index `idx_lecture_series_status_order ON lecture_series (status, display_order)` — optimizes public rendering (`status != 'Hidden' ORDER BY display_order ASC`).
3. **`registration_submissions`** _(PII Table)_:
   - Composite index `idx_submissions_filter ON registration_submissions (request_category, status, submitted_at DESC)` — supports instant filtering and reverse-chronological pagination in the Admin Panel.
   - Contains strictly the fields specified in `SPEC.md` (no internal notes column). Permanent deletion executes a hard `DELETE FROM registration_submissions WHERE id = ?` to honor KVKK deletion rights.
4. **`site_settings`**:
   - Singleton table enforced with `CHECK (id = 1)`. Seeded idempotently during container startup migration so reads always return a valid configuration row.
5. **External Read-Only Caching (Non-DB File + Memory Store):**
   - `DailyPrayerSchedule`: Monthly Başakşehir schedule cached in Node memory (24h TTL) and persisted as `/app/data/cache/prayer-schedule.json` so container restarts or upstream outages serve the last valid monthly table immediately.
   - `RecentVideoItem[]`: Latest 4 YouTube RSS entries cached in Node memory (2h TTL) and persisted as `/app/data/cache/recent-videos.json`.

### 2.2 API Contracts & Interfaces

All API responses return `application/json` (except binary image streaming and `.ics` downloads).

#### Standard Error Response Envelope

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input parameters.",
    "fieldErrors": {
      "fullName": "Must be between 2 and 120 characters."
    }
  }
}
```

Standard HTTP error codes: `400` (`VALIDATION_ERROR`), `401` (`UNAUTHORIZED`), `404` (`NOT_FOUND`), `413` (`PAYLOAD_TOO_LARGE`), `415` (`UNSUPPORTED_MEDIA_TYPE`), `500` (`INTERNAL_ERROR`).

#### Public & Media API Endpoints

| Method | Endpoint                  | Description                                                                                                            | Auth Required | Request Payload                                                        | Success Response                                                               | Error Codes  |
| :----- | :------------------------ | :--------------------------------------------------------------------------------------------------------------------- | :------------ | :--------------------------------------------------------------------- | :----------------------------------------------------------------------------- | :----------- |
| `GET`  | `/api/health`             | Container healthcheck verifying process & SQLite read access                                                           | None          | —                                                                      | `200 { status: "ok", timestamp }`                                              | `500`        |
| `GET`  | `/api/prayer-times`       | Returns today's Başakşehir Adhan times, Hijri/Gregorian dates, calculated Iqama times, next prayer, and staleness flag | None          | Query: `?locale=ar\|tr\|en`                                            | `200 { date, hijriDate, prayers: [...], nextPrayer, isStale }`                 | `500`        |
| `GET`  | `/api/videos/recent`      | Returns up to 4 latest recorded lectures from cached YouTube RSS                                                       | None          | —                                                                      | `200 { items: [{ id, title, thumbnailUrl, videoUrl, publishedAt }], isStale }` | `500`        |
| `GET`  | `/api/events/[id]/ics`    | Generates downloadable RFC 5545 `.ics` calendar file in `Europe/Istanbul` time zone for a published event              | None          | Query: `?locale=ar\|tr\|en`                                            | `200 text/calendar; charset=utf-8`                                             | `404`        |
| `GET`  | `/api/uploads/[filename]` | Streams processed WebP image from `/app/data/uploads/` with immutable caching                                          | None          | Path: strict `^[a-f0-9-]+\.webp$`                                      | `200 image/webp`                                                               | `400`, `404` |
| `POST` | `/api/submissions`        | Validates and stores a categorized public contact/registration submission with status `New`                            | None          | `{ fullName, contactInfo, requestCategory, message, submittedLocale }` | `201 { id, status: "New", submittedAt }`                                       | `400`, `500` |

#### Administrator Authentication & Management Endpoints

| Method   | Endpoint                      | Description                                                                                               | Auth Required | Request Payload                                                                                                                                                      | Success Response                                    | Error Codes                |
| :------- | :---------------------------- | :-------------------------------------------------------------------------------------------------------- | :------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------- | :------------------------- |
| `POST`   | `/api/admin/auth/login`       | Validates single-admin credentials from `.env` and sets signed `HttpOnly` session cookie                  | None          | `{ username, password }`                                                                                                                                             | `200 { authenticated: true }`                       | `400`, `401`               |
| `POST`   | `/api/admin/auth/logout`      | Clears administrative session cookie                                                                      | Admin         | —                                                                                                                                                                    | `200 { authenticated: false }`                      | `401`                      |
| `GET`    | `/api/admin/events`           | Lists all Guest Events (published & unpublished, upcoming & archived)                                     | Admin         | —                                                                                                                                                                    | `200 { events: [...] }`                             | `401`, `500`               |
| `POST`   | `/api/admin/events`           | Creates a new Guest Event                                                                                 | Admin         | `{ title, speakerName, shortNote?, speakerImage?, startsAtIso, recordedVideoUrl?, isPublished }`                                                                     | `201 { event }`                                     | `400`, `401`               |
| `PATCH`  | `/api/admin/events/[id]`      | Updates an existing Guest Event (e.g., edit text, publish toggle, attach post-event video URL)            | Admin         | Partial `GuestEvent` fields                                                                                                                                          | `200 { event }`                                     | `400`, `401`, `404`        |
| `DELETE` | `/api/admin/events/[id]`      | Permanently deletes a Guest Event and its unreferenced uploaded image                                     | Admin         | —                                                                                                                                                                    | `200 { deleted: true }`                             | `401`, `404`               |
| `GET`    | `/api/admin/series`           | Lists all Lecture Series ordered by `displayOrder`                                                        | Admin         | —                                                                                                                                                                    | `200 { series: [...] }`                             | `401`, `500`               |
| `POST`   | `/api/admin/series`           | Creates a new Lecture Series                                                                              | Admin         | `{ title, speakerName, speakerBio?, description, coverImage?, dayOfWeek, timingMode, fixedTime?, recurrence, audienceCategory, playlistUrl?, status, displayOrder }` | `201 { series }`                                    | `400`, `401`               |
| `PATCH`  | `/api/admin/series/[id]`      | Updates a Lecture Series (status toggle `Active`/`Paused`/`Hidden`, order, schedule, translations)        | Admin         | Partial `LectureSeries` fields                                                                                                                                       | `200 { series }`                                    | `400`, `401`, `404`        |
| `DELETE` | `/api/admin/series/[id]`      | Permanently deletes a Lecture Series and its uploaded cover image                                         | Admin         | —                                                                                                                                                                    | `200 { deleted: true }`                             | `401`, `404`               |
| `GET`    | `/api/admin/settings`         | Retrieves the singleton `SiteSettings` row                                                                | Admin         | —                                                                                                                                                                    | `200 { settings }`                                  | `401`, `500`               |
| `PUT`    | `/api/admin/settings`         | Updates Iqama offsets, external links, contact info, and optional impact stats                            | Admin         | Full `SiteSettings` payload                                                                                                                                          | `200 { settings }`                                  | `400`, `401`               |
| `GET`    | `/api/admin/submissions`      | Lists internal Registration Submissions ordered by `submittedAt DESC`                                     | Admin         | Query: `?category=...&status=...`                                                                                                                                    | `200 { submissions: [...] }`                        | `401`, `500`               |
| `PATCH`  | `/api/admin/submissions/[id]` | Updates workflow status (`New`, `Contacted`, `Resolved`, `Archived`)                                      | Admin         | `{ status }`                                                                                                                                                         | `200 { submission }`                                | `400`, `401`, `404`        |
| `DELETE` | `/api/admin/submissions/[id]` | Hard-deletes a Registration Submission (data hygiene / KVKK compliance)                                   | Admin         | —                                                                                                                                                                    | `200 { deleted: true }`                             | `401`, `404`               |
| `POST`   | `/api/admin/uploads`          | Validates, resizes (`maxWidth: 800`), converts uploaded image to WebP, and stores in `/app/data/uploads/` | Admin         | `multipart/form-data` (`file`: JPEG/PNG/WebP/AVIF, max 10MB)                                                                                                         | `201 { filename, url: "/api/uploads/<uuid>.webp" }` | `400`, `401`, `413`, `415` |

_Note:_ Public pages render primarily via React Server Components calling `src/services/*` directly (revalidated on-demand via `revalidatePath` whenever an admin mutation succeeds), avoiding unnecessary internal HTTP loopback requests while exposing clean `/api/*` endpoints for client-side live refresh, form submission, calendar downloads, and admin mutations.

---

## 3. Detailed Component Design & Flow

### 3.1 Component Breakdown

| Component                                                | Responsibility                                                                                                                                                                                                                                     | Tech Stack                                                         | Interfaces Exposed                                                                    |
| :------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| **Request Proxy (`src/proxy.ts`)**                       | Resolves `[locale]` routing (`ar` default with `localePrefix: 'as-needed'`, `/tr`, `/en`), excludes `/api/*` and `/admin/*` from locale rewriting, and redirects unauthenticated requests on `/admin/*` (except `/admin/login`) to `/admin/login`. | Next.js 16 Proxy, `next-intl/middleware`                           | Request interceptor                                                                   |
| **Public Portal UI (`src/app/[locale]/*`)**              | Renders Home (`/`), Programs (`/programs`), Services (`/services`), About (`/about`), Contact (`/contact`), Mobile Quick-Links Hub (`/links`), and Privacy/KVKK (`/privacy`) using static locale JSON files + dynamic domain services.             | Next.js RSC, React Client Components, Tailwind CSS v4, `next-intl` | Public web routes                                                                     |
| **Admin Portal UI (`src/app/admin/*`)**                  | Mobile-responsive single-admin interface for Login, Guest Events CRUD, Lecture Series CRUD, Site Settings editor, and Submissions filter/status/delete view.                                                                                       | Next.js App Router, Tailwind CSS v4, Zod                           | `/admin/*` routes                                                                     |
| **Domain Services (`src/services/domain/*`)**            | Pure business logic: 2-hour event lifecycle split, Iqama offset math, Maghrib-relative series time calculator, `ar -> tr -> en` fallback resolver, and RFC 5545 `.ics` generator.                                                                  | TypeScript                                                         | Typed service functions                                                               |
| **Integration Adapters (`src/services/integrations/*`)** | Fetches, parses, and caches Başakşehir monthly prayer times (Aladhan Diyanet Method 13) and YouTube Channel Atom/RSS videos with disk fallback persistence.                                                                                        | Native `fetch`, `fast-xml-parser`, Node `fs/promises`              | `getTodayPrayerSchedule()`, `getRecentVideos()`                                       |
| **Media Service (`src/services/media/*`)**               | Validates MIME/magic bytes, strips EXIF, resizes images to max width `800px`, encodes to WebP (`quality: 82`), writes/deletes files in `/app/data/uploads/`.                                                                                       | `sharp`, Node `fs/promises`, `crypto`                              | `processAndStoreImage()`, `deleteStoredImage()`                                       |
| **Auth Service (`src/services/auth/*`)**                 | Verifies single `.env` admin credentials using constant-time comparison (`crypto.timingSafeEqual`), creates/verifies HMAC-SHA256 signed `HttpOnly` session cookies.                                                                                | Node `crypto`, Next.js `cookies()`                                 | `verifyCredentials()`, `createSession()`, `requireAdminSession()`, `destroySession()` |
| **Data Access Layer (`src/db/*`)**                       | Manages SQLite singleton connection (WAL mode), Drizzle schema definitions, startup migrations, settings seeding, and typed repositories for all 4 tables.                                                                                         | `better-sqlite3`, `drizzle-orm`                                    | `eventsRepo`, `seriesRepo`, `settingsRepo`, `submissionsRepo`                         |

### 3.2 Internal Flow & Algorithms

#### A. Guest Event 2-Hour Auto-Archival & Nearest-Event Selection Algorithm

Evaluated on every read against the authoritative Istanbul clock (`Date.now()`, with display formatted strictly in `Europe/Istanbul`):

1. Compute `archiveThresholdMs = Date.now() - (2 * 60 * 60 * 1000)` (2 hours prior to current instant).
2. **Upcoming Published Events:** Query `guest_events WHERE is_published = 1 AND starts_at_epoch >= archiveThresholdMs ORDER BY starts_at_epoch ASC`.
   - **Home View & `/links`:** Take `upcomingEvents[0]` only. If `undefined`, omit the featured section/button entirely.
   - **Programs View:** Render all items in `upcomingEvents` in chronological order; if empty, render the localized messaging-channel prompt.
3. **Visiting Scholars Archive:** Query `guest_events WHERE is_published = 1 AND starts_at_epoch < archiveThresholdMs ORDER BY starts_at_epoch DESC`. Render in the Programs archive section with optional `recordedVideoUrl` link.
4. **Localized Field Resolution (`resolveLocaleText(field, activeLocale)`):**
   - Trim `field[activeLocale]`; if non-empty, return it.
   - Else trim `field['ar']`; if non-empty, return it.
   - Else return the first non-empty string among `['tr', 'en']`.

#### B. Prayer Time, Iqama Offset & Maghrib-Relative Series Flow

```mermaid
sequenceDiagram
    participant Client as Visitor Browser
    participant RSC as Home / Programs RSC
    participant PrayerSvc as PrayerTimeService
    participant Cache as Memory + /app/data/cache
    participant ExtAPI as Aladhan API (Method 13)
    participant DB as SQLite (site_settings)

    Client->>RSC: Request /[locale] or /[locale]/programs
    RSC->>PrayerSvc: getTodayPrayerSchedule()
    PrayerSvc->>Cache: Check current Istanbul YYYY-MM-DD in memory
    alt Cache Miss or New Day
        PrayerSvc->>ExtAPI: GET calendar (Başakşehir coords, Method 13, 5s timeout)
        alt Upstream Success
            ExtAPI-->>PrayerSvc: Monthly Adhan + Hijri table
            PrayerSvc->>Cache: Update memory (24h) + write prayer-schedule.json
        else Upstream Failure / Timeout
            PrayerSvc->>Cache: Read last prayer-schedule.json
            PrayerSvc-->>PrayerSvc: Match today's date or mark isStale=true
        end
    end
    PrayerSvc->>DB: Read Iqama offsets from site_settings (id=1)
    PrayerSvc-->>RSC: Adhan times + Calculated Iqama times + Maghrib base time
    RSC->>RSC: Compute approximate After-Maghrib lecture times (+15m post-Maghrib / configurable display offset)
    RSC-->>Client: Rendered HTML + Hydration props for live Next-Prayer countdown
```

- **Live Client Countdown:** A lightweight Client Component hydrates with today's Istanbul timestamps from the server and ticks every second in the browser using UTC epoch comparisons (`targetEpoch - Date.now()`), ensuring zero browser-timezone drift even for visitors outside Türkiye.
- **Maghrib-Relative Lecture Timing:** For any `LectureSeries` where `timingMode === 'AfterMaghrib'`, the system computes `maghribIqamaTime + 12 minutes` (or `maghribAdhan + maghribIqamaOffsetMin + 10 min`, rounded to the nearest 5 minutes—matching the user's ~18:05 example when Maghrib is 17:43 and Iqama is 17:53) and displays it as an approximate Istanbul local time (`~HH:mm`).

#### C. Admin Image Upload & Cache Revalidation Flow

1. Admin submits a `multipart/form-data` upload to `POST /api/admin/uploads`.
2. Auth guard validates signed cookie; file size (`<= 10MB`) and magic-byte image inspection (via `sharp(buffer).metadata()`) reject non-image payloads (`415`) or oversized files (`413`).
3. `sharp` auto-orients (`.rotate()`), strips EXIF metadata, resizes with `{ width: 800, withoutEnlargement: true }`, encodes to `.webp({ quality: 82 })`, and writes atomically to `/app/data/uploads/<uuid>.webp`.
4. Admin submits event/series save referencing `<uuid>.webp`; upon successful DB commit, the handler calls `revalidatePath('/', 'layout')` to flush cached public RSC views immediately.

---

## 4. Quality Attribute Strategies

### 4.1 Security & Privacy Implementation

- **Single-Admin Authentication (Aligned to `SPEC.md` Simplicity):**
  - Credentials (`ADMIN_USERNAME`, `ADMIN_PASSWORD`) and a 32-byte signing secret (`SESSION_SECRET`) are injected strictly via `.env` at runtime (never committed to source control).
  - Credential checks use `crypto.timingSafeEqual` on SHA-256 digests to prevent timing leaks.
  - Authenticated sessions issue an `HttpOnly`, `Secure` (in production), `SameSite=Lax`, `Path=/` cookie containing `payload.signature` (HMAC-SHA256) with a 24-hour expiration. Logout clears the cookie immediately.
  - Per `SPEC.md` Out of Scope, no RBAC, multi-user tables, password recovery flows, brute-force account lockouts, or security audit logs are built.
- **PII & KVKK (Law No. 6698) Safeguards:**
  - `registration_submissions` is readable and mutable exclusively via authenticated `/api/admin/submissions/*` routes and `/admin/submissions` pages; public pages never query this table.
  - Permanent hard-deletion removes the row immediately from SQLite to honor KVKK deletion requests.
  - A dedicated multilingual `/privacy` view presents the Foundation's KVKK Disclosure (_Aydınlatma Metni_) and is linked directly beneath the Contact & Registration form alongside the parent/guardian notice for minor enrollments.
- **Input & Transport Security:**
  - All API payloads are validated with strict Zod schemas enforcing `SPEC.md` length limits and URL/enum constraints.
  - All Drizzle queries are strictly parameterized (preventing SQL injection).
  - `/api/uploads/[filename]` enforces a strict UUID-WebP regex (`^[0-9a-f-]{36}\.webp$`) and resolves paths safely inside `/app/data/uploads` to eliminate path-traversal attacks.
  - Caddy enforces HTTPS (TLS 1.2/1.3) and automatic HTTP-to-HTTPS redirection for `hamzacami.com`.

### 4.2 Reliability & Fault Tolerance

- **SQLite Concurrency & Durability:** Enabled `WAL` journal mode (`PRAGMA journal_mode = WAL;`), `PRAGMA synchronous = NORMAL;`, and `PRAGMA busy_timeout = 5000;` prevent read/write lock contention during concurrent public traffic and admin edits.
- **Two-Tier Fallback for External Dependencies:**
  - Outbound fetches to Aladhan API and YouTube RSS enforce a strict `5000ms` `AbortSignal.timeout(5000)` and 1 retry on transient network failure.
  - Every successful fetch updates both in-memory cache and disk snapshots (`/app/data/cache/prayer-schedule.json` and `recent-videos.json`). If an upstream provider fails or the container restarts offline, the system serves the stored snapshot with `isStale: true` instead of failing the page.
- **Isolated UI Failure Boundaries:** Prayer Times, Upcoming Guest Events, and Recent Videos components wrap data-dependent blocks cleanly so any unexpected failure degrades locally without affecting mosque navigation or contact forms.
- **Container Lifecycle Resilience:** Docker Compose configures `restart: unless-stopped`, a `/api/health` healthcheck, and proper `SIGTERM` handling to close the SQLite connection cleanly on container restarts or deployments.

### 4.3 Performance & Scalability

- **Server-First Rendering & Minimal Client JS:** Public pages (`Home`, `Programs`, `Services`, `About`, `Privacy`, `Links`) render as React Server Components, shipping client JavaScript only for interactive islands (Next-Prayer live countdown, Services tabs, expandable speaker bios, Language Switcher, and Contact Form).
- **Zero-Latency Local Reads:** SQLite on the VPS local disk delivers sub-millisecond reads for 4 lightweight tables without TCP connection overhead.
- **Media Optimization:** Automatic `sharp` conversion to WebP (max width `800px`) combined with `Cache-Control: public, max-age=31536000, immutable` on UUID-named uploaded images keeps mobile data usage minimal.
- **Static Institutional Content:** Fixed narratives, timelines, values, facilities, and gallery assets reside in static i18n JSON bundles (`messages/ar.json`, `messages/tr.json`, `messages/en.json`) and optimized build-time images under `public/images/`, keeping runtime DB queries minimal.

---

## 5. Deployment & Infrastructure Strategy

### 5.1 Environments & Topology

| Environment                      | Topology                                                                                                                                          | Persistence & Configuration                                                                                                                   | Purpose                                                                               |
| :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| **Local Development**            | `npm run dev` on host (`TZ=Europe/Istanbul`)                                                                                                      | Local `./data/hamza.db` & `./data/uploads/`, `.env.local`                                                                                     | Fast feature development, type checking, and manual verification                      |
| **Staging / Preview**            | Single Docker Compose stack on VPS subdomain (e.g., `staging.hamzacami.com`) or local `docker compose up`                                         | Isolated `./data-staging:/app/data`, separate `.env.staging`                                                                                  | Pre-release verification of standalone Docker image, migrations, and RTL/LTR behavior |
| **Production (`hamzacami.com`)** | Single Linux VPS (minimum 1 vCPU, 1GB RAM) running Docker Compose with 2 containers: `app` (Next.js standalone) and `caddy` (`caddy:2.11-alpine`) | Host bind mount `./data:/app/data` (SQLite DB + uploads + cache) and Docker named volumes `caddy_data` (`/data`) & `caddy_config` (`/config`) | Live public traffic with automatic Let's Encrypt HTTPS                                |

#### Production Container Configuration Highlights

- **`app` container:** Multi-stage `Dockerfile` (`deps` -> `builder` -> `runner` on `node:22-bookworm-slim`), running as non-root user `nextjs`, setting `TZ=Europe/Istanbul` and `NODE_ENV=production`. Startup script executes idempotent Drizzle migrations + singleton settings seed, then `exec node server.js`.
- **`caddy` container:** Mounts `./conf:/etc/caddy` (directory mount per Caddy Docker best practices to preserve graceful reloads) with minimal `Caddyfile` proxying `hamzacami.com` and `www.hamzacami.com` (redirecting `www` -> apex) to `app:3000`.
- **Backup Strategy:** Daily host cron job runs `sqlite3 /srv/hamza/data/hamza.db ".backup '/srv/hamza/backups/hamza-$(date +%F).db'"` alongside periodic rsync/archive of `/srv/hamza/data/uploads/` (safe online backup under WAL mode without stopping the container).

### 5.2 CI/CD Pipeline & IaC

- **Infrastructure as Code (IaC):** All runtime topology is version-controlled in the repository via `Dockerfile`, `docker-compose.yml`, `conf/Caddyfile`, `.env.example`, and `drizzle/` SQL migration files.
- **CI Pipeline (GitHub Actions on Pull Request & `main` push):**
  1. **Install & Type-Check:** `npm ci` -> `npx tsc --noEmit`.
  2. **Lint & i18n Parity Check:** `npm run lint` + script verifying identical key sets across `messages/ar.json`, `messages/tr.json`, and `messages/en.json`.
  3. **Schema & Build Sanity:** `npx drizzle-kit check` -> `npm run build` (verifying `output: 'standalone'` compiles cleanly).
  4. **Docker Image Build Verification:** `docker build .` confirming native dependencies (`better-sqlite3`, `sharp`) bundle properly into the runner stage.
- **Deployment Flow:** Manual or tag-triggered SSH deploy on VPS: `git pull` -> `docker compose build app` -> `docker compose up -d` -> verify `GET https://hamzacami.com/api/health` returns `200 ok`.

---

## 6. Verification & Readiness Strategy

### 6.1 Automated Sanity & Build Verification

Every milestone and pull request must pass the following automated quality gates before manual sign-off:

1. **Strict TypeScript Compilation:** `npx tsc --noEmit` exits with `0` errors across app, repositories, services, and scripts.
2. **ESLint & Next.js Rules:** `npm run lint` exits with `0` errors (enforcing React hooks safety, accessibility lint checks, and Next.js App Router conventions).
3. **i18n Translation Key Audit:** A dedicated check script (`npm run check:i18n`) verifies that every translation key present in `messages/ar.json` exists in both `messages/tr.json` and `messages/en.json` with non-empty strings.
4. **Drizzle Migration Integrity:** `npx drizzle-kit check` verifies SQL migration snapshots match `src/db/schema.ts` with no ungenerated drift.
5. **Production Standalone Build & Container Smoke Test:** `npm run build` completes with zero errors, and starting the built Docker container responds `200` on `/api/health`, `/`, `/tr`, `/en`, `/links`, and `/admin/login`.

### 6.2 Real-World Manual Testing Readiness

Before approving each milestone or production release, verify the live running application (seeded with realistic Hamza Mosque Arabic/Turkish/English content) against these concrete runtime checks:

1. **Multilingual & RTL/LTR Switching:**
   - Open `/` in a clean browser session; verify Arabic loads by default with `<html lang="ar" dir="rtl">`.
   - Switch to Turkish (`/tr`) and English (`/en`); verify `<html dir="ltr">`, mirrored icons/spacing, preserved locale across page navigation, and Arabic fallback rendering on a test Guest Event whose English title was intentionally left blank.
2. **Prayer Times, Iqama Offsets & Live Countdown:**
   - Verify today's Başakşehir Adhan times and Hijri/Gregorian date match Istanbul local date.
   - Update Fajr Iqama offset in `/admin` Settings (e.g., `30` -> `25`) and verify `/` immediately updates Fajr Iqama time and Next Prayer countdown.
   - Simulate external prayer API timeout (invalid URL override in local dev) and verify stored fallback schedule renders with staleness notice rather than crashing.
3. **Guest Event 2-Hour Lifecycle & Multi-Event Precedence:**
   - Create two published future Guest Events (Event A in 2 days, Event B in 7 days) and one unpublished future Event C.
   - Verify `/` and `/links` show **only** Event A, `/programs` shows Event A then Event B chronologically, and Event C is hidden everywhere.
   - Click the `.ics` Add-to-Calendar button and verify the downloaded file opens with the exact `Europe/Istanbul` start time.
   - Create a published Guest Event whose `startsAt` is `2 hours and 5 minutes` ago (Istanbul time); verify it does NOT appear on `/` or `/links` and DOES appear in the Visiting Scholars Archive on `/programs`.
   - Unpublish/archive all upcoming events and verify `/` and `/links` render zero blank gap while `/programs` shows the messaging-channel empty state.
4. **Lecture Series & Recent Videos:**
   - Verify a Maghrib-linked series displays an automatically computed approximate Istanbul time and a `FixedTime` series displays its configured time.
   - Toggle a series status through `Active` -> `Paused` -> `Hidden` in `/admin` and verify corresponding public visibility and Paused badge behavior.
   - Verify the latest 3–4 videos from the YouTube RSS feed appear on `/`.
5. **Services Pre-Fill, Contact Form, KVKK & Registrant Tracking:**
   - On `/services`, switch through all 4 tabs and click `Request Ijazah Coordination`; verify navigation to `/contact` with `Ijazah` pre-selected.
   - Verify the inline KVKK link navigates to `/privacy` and the parent/guardian minor notice is visible.
   - Submit invalid/empty payloads to verify localized inline errors, then submit a valid Quran Circles registration.
   - Log into `/admin`, locate the new submission under `Quran Circles` + `New`, transition status to `Contacted` and `Resolved`, then delete the test record and confirm permanent removal.
6. **WebP Image Upload & Docker Volume Persistence:**
   - Upload a large JPEG/PNG (`>2MB`) for a Guest Event via `/admin`; verify it is saved as `.webp` (`<= 800px` wide) under `/app/data/uploads/` and loads cleanly in public views.
   - Restart the Docker container (`docker compose restart app`) and verify the SQLite database records and uploaded WebP images persist intact.

---

## 7. Risk Management & Open Decisions

### 7.1 Architectural Decision Records (ADRs)

- **ADR-001: Embedded SQLite (`better-sqlite3` + Drizzle `0.45.x`) over External PostgreSQL/MySQL**
  - _Context:_ The system manages 4 lightweight tables with low write volume (1–2 admins + community registration forms) and prioritizes minimal VPS cost and maintenance.
  - _Decision:_ Use SQLite in WAL mode stored on a mounted Docker volume (`/app/data/hamza.db`) accessed via Drizzle ORM stable `0.45.x`.
  - _Consequences:_ Eliminates a separate DB container, yields sub-millisecond reads, and simplifies backups to a single file; constrains horizontal multi-node write scaling (acceptable for a single-mosque portal).
- **ADR-002: Static i18n JSON Bundles for Institutional Copy vs. Full Headless CMS**
  - _Context:_ `SPEC.md` requires zero layout breakage from routine admin updates and explicitly keeps static institutional copy and gallery photos out of the admin panel.
  - _Decision:_ Store static pages (Home Hero, Services, About, Privacy/KVKK) in typed `next-intl` JSON files (`messages/{ar,tr,en}.json`) and restrict SQLite tables strictly to dynamic entities (`guest_events`, `lecture_series`, `registration_submissions`, `site_settings`).
  - _Consequences:_ Guarantees visual integrity and instant SSR rendering; requires a code commit/redeploy for rare annual edits to institutional history or static services.
- **ADR-003: Runtime Volume Uploads Streamed via `/api/uploads/[filename]` Instead of `public/`**
  - _Context:_ Next.js standalone production builds do not reliably serve files written into `public/` after build time, and container rebuilds wipe non-mounted directories.
  - _Decision:_ Compress uploaded images to WebP via `sharp` into `/app/data/uploads/` (mounted volume) and serve them via an immutable-cached Route Handler with strict UUID filename validation.
  - _Consequences:_ Uploaded media survives container updates and stays backed up alongside the database, with negligible Node streaming overhead behind Caddy.
- **ADR-004: Native HMAC-SHA256 Signed `HttpOnly` Cookie for Single-Admin Auth**
  - _Context:_ `SPEC.md` mandates a single `.env`-configured admin account and explicitly excludes RBAC, password recovery, account lockouts, and user tables.
  - _Decision:_ Implement minimal stateless HMAC-signed session cookies using Node.js `crypto` without third-party auth frameworks.
  - _Consequences:_ Zero external auth dependencies and clean alignment with `SPEC.md`; rotating `ADMIN_PASSWORD` or `SESSION_SECRET` in `.env` immediately invalidates prior sessions.
- **ADR-005: Aladhan API (Diyanet Method 13) + Disk Snapshot Fallback for Prayer Times**
  - _Context:_ The mosque requires daily Başakşehir prayer times and Hijri dates without manual entry or brittle paid keys, plus resilience against upstream downtime.
  - _Decision:_ Fetch monthly schedules using Aladhan Method 13 (Diyanet İşleri Başkanlığı calculation) for Başakşehir coordinates via an Adapter interface, caching in memory (24h) and `/app/data/cache/prayer-schedule.json`.
  - _Consequences:_ Works immediately with zero API credentials and survives multi-day outages; adapter interface allows drop-in replacement if official Diyanet API credentials are later enabled.
- **ADR-006: `next-intl` v4 with `localePrefix: 'as-needed'` and Arabic Default**
  - _Context:_ `SPEC.md` specifies Arabic as default (RTL) alongside Turkish and English (LTR), with clean root URLs (`/` and `/links`) for bios and print QR codes.
  - _Decision:_ Configure `next-intl` v4 in `src/proxy.ts` with `defaultLocale: 'ar'` and `localePrefix: 'as-needed'`, keeping `/` and `/links` unprefixed for Arabic while serving `/tr/*` and `/en/*` cleanly.
  - _Consequences:_ Preserves canonical `hamzacami.com` and `hamzacami.com/links` URLs across printed materials and social bios while supporting full 3-language SEO and routing.

### 7.2 Open Technical Decisions & Research Needed

- **Prayer-Time Minute-Level Parity Verification (Diyanet Official vs. Aladhan Method 13):**
  - _Context:_ Aladhan Method 13 uses Diyanet's calculation parameters for Başakşehir coordinates, whereas Diyanet's official district tables (`namazvakitleri.diyanet.gov.tr` / `awqatsalah.diyanet.gov.tr`) occasionally apply minor `±1–2` minute district-specific _temkin_ adjustments.
  - _Research Needed:_ Run a short pre-implementation spike comparing 30 days of Aladhan Method 13 output for Başakşehir (`41.0932, 28.8020`) against official Diyanet Başakşehir district times. If minute discrepancies exceed 1 minute, either apply Aladhan `tune` query offsets or obtain official Diyanet API credentials (`awqatsalah.diyanet.gov.tr`) for the `PrayerTimeProvider` adapter.
- **Official Production Identifiers & Multilingual Legal Copy Supply:**
  - _Context:_ YouTube RSS ingestion requires the exact `YOUTUBE_CHANNEL_ID` (`UC...`), the interactive map requires confirmed coordinates/embed parameters for `Ziya Gökalp, Karacaoğlan Sk No:12, 34100 Başakşehir/İstanbul`, and Turkish/English translations (especially legally reviewed Turkish KVKK _Aydınlatma Metni_ text) must be finalized before launch.
  - _Research Needed:_ Collect exact `YOUTUBE_CHANNEL_ID`, featured most-viewed lecture URL (_Sakarat al-Mawt_ — Dr. Ahmad Shaker), verified external links (`Baian.ai`, WhatsApp channel, social handles), and finalized AR/TR/EN copy assets prior to production seeding.
- **Off-Server Backup Destination on Production VPS:**
  - _Context:_ Local cron backups protect against accidental deletion, but not full VPS disk loss.
  - _Research Needed:_ Confirm whether the mosque's VPS provider includes automated disk snapshots or if a lightweight scheduled sync (e.g., encrypted copy of `/srv/hamza/backups/` to low-cost S3-compatible object storage) should be configured during VPS provisioning.

### 7.3 Technical Debt Strategy

- **Acceptable Initial Debt:**
  - Single-instance in-memory caching for prayer times and YouTube RSS (paired with disk JSON snapshots) rather than Redis — appropriate for a single-container VPS topology.
  - Manual JSON file updates for rare annual edits to static institutional text and gallery photos.
- **Tracking & Paydown Cadence:**
  - Track deferred enhancements and dependency upgrades (Next.js 16.x security patches, Drizzle ORM 1.0 GA migration once stable) via lightweight GitHub Issues labeled `tech-debt` and `dependencies`.
  - Conduct a brief quarterly maintenance check to apply Node.js/Next.js/Caddy security patches, test a SQLite backup restoration, and audit stored `registration_submissions` older than 12 months with mosque leadership for KVKK data minimization.
