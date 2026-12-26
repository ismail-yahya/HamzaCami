# Project Constitution: Hamza Mosque & Foundation Digital Portal

> This document is the supreme law of the codebase for both human developers and AI agents. Every subsequent implementation plan, agent prompt, and code contribution MUST strictly adhere to these rules. In the event of a conflict between AI training data and this document, this document prevails.

## 1. Non-Negotiable Core Principles & Philosophy

1. **Scope & Simplicity Discipline**: Every module, table, endpoint, and dependency MUST map directly to `SPEC.md` and `PLAN.md`. Developers and AI agents MUST NOT introduce unapproved dependencies (e.g., PostgreSQL, Prisma, Redis, NextAuth/Clerk, SMTP/Telegram notification SDKs, CAPTCHA widgets, CSV export libraries) or features listed as Explicitly Out of Scope (donations, RBAC, admin notes, urgent banners).
2. **Time-Zone Determinism (`Europe/Istanbul`)**: All dates, Hijri/Gregorian displays, prayer/Iqama calculations, Maghrib-relative series times, and the 2-hour post-start event archival threshold MUST evaluate strictly in `Europe/Istanbul`. Code MUST NEVER rely on host OS or browser local time zones without explicit IANA `Europe/Istanbul` conversion.
3. **Multilingual & Bidirectional Integrity**: Every public UI view MUST render accurately in Arabic (`ar`, default, RTL), Turkish (`tr`, LTR), and English (`en`, LTR). Dynamic content MUST always resolve through the deterministic localized fallback helper (`activeLocale -> ar -> tr -> en`) so public cards NEVER render blank.
4. **Architectural Boundary Enforcement**: Data access, external integrations, domain logic, and UI rendering MUST remain strictly separated across the layered Modular Monolith defined in `PLAN.md`. Layout integrity of static institutional copy MUST be protected by keeping static text in `next-intl` JSON bundles rather than editable database fields.
5. **Privacy & Fault-Tolerant Operations**: Personal Identifiable Information (`registration_submissions`) MUST be strictly isolated under Turkish KVKK (Law No. 6698), NEVER leaked to public views or logs, and support permanent hard deletion. External feed failures (prayer times, YouTube RSS) MUST NEVER crash public pages.

## 2. Coding Standards & Best Practices

### 2.1 Stack-Specific Language Guidelines

- **TypeScript (`5.x`, Strict Mode)**:
  - **MUST** enable `"strict": true`, `"noUncheckedIndexedAccess": true`, and `"noImplicitOverride": true` in `tsconfig.json`.
  - **MUST NOT** use `any`, `@ts-ignore`, or `@ts-expect-error` to silence compiler errors. Use `unknown` with explicit Zod schemas or type guards.
  - **MUST** validate every external input (API JSON bodies, query params, multipart uploads, external API responses, and `.env` variables) at runtime using Zod `4.6.x`.
- **Next.js `16.5.x` (App Router & Standalone Mode)**:
  - **MUST** use `src/proxy.ts` for request routing and admin interception; **MUST NOT** create a deprecated `middleware.ts` file.
  - **MUST** `await` all Next.js 16 asynchronous request APIs (`params`, `searchParams`, `cookies()`, `headers()`).
  - **MUST** default to React Server Components (RSC); add `'use client'` ONLY to leaf interactive islands (countdown timer, language switcher, service tabs, bio toggles, contact form, admin interactive forms).
  - **MUST** call `revalidatePath('/', 'layout')` after every successful administrative database mutation so public RSC views update immediately.
  - **MUST NOT** write runtime-uploaded media into `public/`; all uploaded images MUST be processed by `sharp` into WebP (`maxWidth: 800`) inside `/app/data/uploads/` and served exclusively via `/api/uploads/[filename]`.
- **Tailwind CSS `4.3.x` (RTL/LTR Bidirectional Rules)**:
  - **MUST** use CSS logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`, `rounded-s-*`, `rounded-e-*`) for all directional spacing, alignment, and positioning.
  - **MUST NOT** use physical directional classes (`ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`, `text-left`, `text-right`) except where intentionally direction-invariant (e.g., numeric phone numbers or LTR email/URLs marked with `dir="ltr"`).
- **Drizzle ORM `0.45.4` & SQLite (`better-sqlite3` `13.2.x`)**:
  - **MUST** initialize SQLite once as a process singleton with `PRAGMA journal_mode = WAL;`, `PRAGMA busy_timeout = 5000;`, and `PRAGMA foreign_keys = ON;`.
  - **MUST** define all schema changes in `src/db/schema.ts` and generate versioned SQL migrations via `drizzle-kit`. Ad-hoc manual `ALTER TABLE` statements outside migrations are strictly prohibited.

### 2.2 File, Directory & Symbol Naming Rules

All source code MUST live under `src/` following the modular layout established in `PLAN.md` (`src/app`, `src/components`, `src/services/domain`, `src/services/integrations`, `src/services/media`, `src/services/auth`, `src/db`, `src/lib`, `messages/`).

| Artifact                                 | Convention                              | Example                                                                    |
| :--------------------------------------- | :-------------------------------------- | :------------------------------------------------------------------------- |
| Files (React Components)                 | `PascalCase.tsx`                        | `PrayerTimesCard.tsx`, `GuestEventBanner.tsx`                              |
| Files (Utilities, Services, Repos)       | `kebab-case.ts`                         | `prayer-time-service.ts`, `events-repo.ts`, `locale-fallback.ts`           |
| Files (Next.js App Routes)               | Lowercase App Router conventions        | `src/app/[locale]/programs/page.tsx`, `src/app/api/submissions/route.ts`   |
| Variables & Parameters                   | `camelCase`                             | `archiveThresholdMs`, `maghribAdhan`, `activeLocale`                       |
| Functions & Methods                      | `camelCase` (verb-first)                | `resolveLocaleText()`, `getTodayPrayerSchedule()`, `requireAdminSession()` |
| Classes, Types, Interfaces & Zod Schemas | `PascalCase` (`Schema` suffix for Zod)  | `GuestEvent`, `DomainError`, `CreateEventSchema`                           |
| Constants & Env Keys                     | `UPPER_SNAKE_CASE`                      | `EVENT_ARCHIVE_OFFSET_MS`, `ADMIN_USERNAME`, `SESSION_SECRET`              |
| Database Tables & Columns (SQLite)       | `snake_case` (plural table names)       | `guest_events`, `starts_at_epoch`, `fajr_iqama_offset_min`                 |
| i18n Translation Files & Keys            | `locale.json` + nested `camelCase` keys | `messages/ar.json`, `home.prayerCard.nextPrayer`                           |

### 2.3 Code Formatting & Linting Configuration

- **Linter**: ESLint (`eslint-config-next` with TypeScript strict rules) MUST be configured in `eslint.config.mjs` and MUST exit with `0` errors and `0` warnings (`npm run lint`).
- **Formatter**: Prettier (with `prettier-plugin-tailwindcss`) MUST enforce consistent formatting across all `.ts`, `.tsx`, `.json`, `.css`, and `.md` files (2-space indent, single quotes, trailing commas, semicolons). `npx prettier --check .` MUST exit with `0` errors.
- **Type-Checker**: `npx tsc --noEmit` MUST exit with `0` errors.
- **i18n Key Parity**: `npm run check:i18n` MUST verify that `messages/ar.json`, `messages/tr.json`, and `messages/en.json` share identical key structures with zero empty values and exit with `0` errors.
- **Migration Integrity**: `npx drizzle-kit check` MUST exit with `0` errors.

### 2.4 Error Handling & Structured Logging

- **Custom Error Hierarchy**: Application code MUST throw typed subclasses of `AppError` (defined in `src/lib/errors.ts`):
  - `ValidationError` (`400`, `VALIDATION_ERROR`, optional `fieldErrors`)
  - `UnauthorizedError` (`401`, `UNAUTHORIZED`)
  - `NotFoundError` (`404`, `NOT_FOUND`)
  - `PayloadTooLargeError` (`413`, `PAYLOAD_TOO_LARGE`)
  - `UnsupportedMediaTypeError` (`415`, `UNSUPPORTED_MEDIA_TYPE`)
  - `ExternalProviderError` (`502`/internal fallback trigger, `EXTERNAL_PROVIDER_ERROR`)
  - Generic `throw new Error(...)` MUST NOT be thrown in domain, repository, or API handler code.
- **No Silent Swallowing**: Code MUST NOT use empty `try/catch` blocks. Caught errors MUST either be logged with structured context and cleanly degraded (e.g., serving cached prayer/video snapshots) or rethrown/mapped by the centralized API error handler (`handleApiError`).
- **Structured JSON Logging**: Server-side code MUST use a centralized logger (`src/lib/logger.ts`) emitting single-line JSON (`{ "timestamp", "level", "component", "message", "meta" }`). Raw `console.log` statements MUST NOT exist in committed production code.
- **Strict PII & Secret Redaction**: Logs MUST NEVER include passwords, session secrets, cookies, or `RegistrationSubmission` PII fields (`fullName`, `contactInfo`, `message`). Log only opaque `id`, `requestCategory`, and `status` when tracing submission operations.
- **Log Levels**:
  - `error`: Unhandled exceptions, SQLite failures, image processing crashes, migration errors.
  - `warn`: Upstream prayer-time or YouTube RSS timeouts/failures triggering stale fallback cache, rejected invalid upload attempts.
  - `info`: Container startup, migration completion, cache refresh success, admin login/logout events (without credentials).
  - `debug`: Non-sensitive query timing or cache hit/miss telemetry (disabled in `NODE_ENV=production`).

## 3. Architectural Constraints & Patterns

### 3.1 Architectural Style Enforcement

- **Strict Unidirectional Layer Dependencies**:
  1. `src/app/*` (Pages & Route Handlers) -> MAY import `src/components/*`, `src/services/*`, and `src/lib/*`.
  2. `src/services/domain/*` -> MUST contain pure business logic and TypeScript types; MUST NOT import Next.js runtime modules (`next/headers`, `next/cache`), React, or Drizzle database drivers directly.
  3. `src/services/integrations/*`, `src/services/media/*`, `src/services/auth/*` -> MAY import `src/lib/*` and external adapters; MUST isolate third-party protocols behind typed interfaces.
  4. `src/db/repositories/*` -> MUST be the ONLY layer executing Drizzle ORM queries against SQLite.
- **Prohibited Couplings**:
  - UI components (`src/components/*`) and page files (`src/app/**/page.tsx`) MUST NOT import `better-sqlite3`, `drizzle-orm`, or `src/db/index.ts` directly; they MUST go through `src/services/*` or `src/db/repositories/*`.
  - Public RSC pages and public `/api/*` handlers MUST NEVER import or invoke `submissionsRepo.findAll()` or any read method on `registration_submissions`.
  - Admin forms MUST NOT modify static institutional text or gallery assets.

### 3.2 Interface & API Design Standards

- **Strict Contract Fidelity**: All endpoints MUST match the exact paths, HTTP methods, authentication requirements, and payloads defined in `PLAN.md` Section 2.2 (`/api/*` for public/media/ICS routes and `/api/admin/*` for authenticated administrative routes). Developers and AI agents MUST NOT invent unapproved path prefixes (such as `/api/v1/*`) or undocumented endpoints.
- **HTTP Status Codes**: Route Handlers MUST use exact semantic status codes: `200` (OK), `201` (Created), `400` (Validation Error), `401` (Unauthorized), `404` (Not Found), `413` (Payload Too Large), `415` (Unsupported Media Type), and `500` (Internal Error).
- **Unified Error Envelope**: Every non-2xx JSON response MUST return the exact structure defined in `PLAN.md`:
  ```json
  {
    "error": {
      "code": "STRING_CODE",
      "message": "Human readable message",
      "fieldErrors": { "field": "Optional validation reason" }
    }
  }
  ```
- **Centralized Auth & Error Guards**: Every `/api/admin/*` route (except `/api/admin/auth/login`) MUST invoke `await requireAdminSession()` as its very first statement before reading payloads or touching storage. Every Route Handler MUST wrap execution in `handleApiError`.

## 4. Quality & Verification Policy

### 4.1 Verification Strategy

- **Build Integrity**: MUST enforce clean TypeScript compilation, zero ESLint warnings/errors, valid Prettier formatting, i18n key parity across `ar`/`tr`/`en`, valid Drizzle migration state, and successful Next.js standalone production compilation.
- **Critical Logic Checks**: MUST verify pure deterministic domain functions (`resolveLocaleText`, 2-hour event lifecycle split, Iqama offset math, Maghrib-relative time rounding, `.ics` generation) with focused unit tests using realistic Istanbul timestamps.
- **Real-World Runtime Testing**: MUST verify public views, admin CRUD flows, SQLite persistence, WebP uploads, RTL/LTR rendering, and fallback caching against a live running server with realistic data rather than mock-only test suites.

### 4.2 Build Integrity & Code Sanity

Automated verification commands MUST all exit with status `0` before any task or PR is accepted:

1. `npx tsc --noEmit`
2. `npm run lint`
3. `npx prettier --check .`
4. `npm run check:i18n`
5. `npx drizzle-kit check`
6. `npm run build`

### 4.3 Real-World Functional Verification

- Every completed feature MUST be executed and validated against realistic Hamza Mosque data (Arabic, Turkish, and English copy, Başakşehir prayer times, Istanbul event timestamps, real image uploads) in a live local dev server or Docker runtime.
- Mock-only UI/API test suites that bypass real SQLite reads/writes, `sharp` WebP conversion, or `next-intl` RTL rendering MUST NOT be used as a substitute for live runtime verification.
- Every milestone deliverable MUST include concise, reproducible manual verification steps matching `PLAN.md` Section 6.2 so stakeholders can immediately verify behavior in a browser.

### 4.4 Definition of Done (DoD)

A task is ONLY considered "Done" when ALL of the following are true:

1. **Code Complete**: All functional requirements and BDD acceptance criteria from `SPEC.md` assigned to the task are fully implemented in compliance with `PLAN.md`.
2. **Build Sanity**: `tsc --noEmit`, `npm run lint`, `prettier --check`, `check:i18n`, `drizzle-kit check`, and `npm run build` all exit with `0` errors.
3. **Real-World Verification**: Feature is verified in a live running environment with realistic data (including RTL/LTR and `Europe/Istanbul` time checks where applicable) and ready for human manual testing.
4. **No Vulnerabilities**: `npm audit --omit=dev --audit-level=high` reports `0` high or critical vulnerabilities, and zero secrets are committed.
5. **Documentation**: All new exported functions, repositories, domain helpers, and custom error classes include concise TSDoc comments explaining intent, parameters, and invariants.
6. **State Updated**: `progress.log` has been appended with the completed task entry in the mandatory YAML format.

## 5. Security & Compliance Requirements

### 5.1 Secure Coding Practices

- **Parameterized Queries Only**: ALL database operations MUST use Drizzle ORM parameterized query builders. Raw SQL string concatenation or template interpolation is strictly prohibited.
- **XSS & HTML Safety**: All user-submitted and admin-entered text MUST be rendered through React's default text escaping. `dangerouslySetInnerHTML`, `innerHTML`, and `eval` are strictly prohibited across the entire codebase.
- **URL Protocol Validation**: All admin-configured external links (`broadcastChannelUrl`, `liveTranslationUrl`, `videoChannelUrl`, `mapLocationUrl`, `recordedVideoUrl`, `playlistUrl`, `socialLinks`) MUST be validated with Zod to allow ONLY `https://` or `http://` protocols (rejecting `javascript:`, `data:`, and malformed URIs).
- **Safe Media Upload & Serving**: Uploaded files MUST be inspected via `sharp` magic-byte metadata (never trusting file extensions or `Content-Type` headers alone), capped at `10MB`, stripped of EXIF metadata, renamed to generated UUID v4 `.webp` filenames, and served through `/api/uploads/[filename]` with strict regex validation (`^[0-9a-f-]{36}\.webp$`) preventing path traversal.
- **Secrets Hygiene**: `.env`, `.env.local`, and `.env.production` MUST be listed in `.gitignore`. Hardcoded credentials, session secrets, or private keys MUST NEVER appear in source code, tests, or `Dockerfile`.

### 5.2 Data Protection & Privacy

- **Single-Admin Authentication Integrity**: Admin credentials (`ADMIN_USERNAME`, `ADMIN_PASSWORD`) MUST be compared using constant-time SHA-256 digest matching (`crypto.timingSafeEqual`). Admin session cookies MUST be signed with HMAC-SHA256 using `SESSION_SECRET`, expire within 24 hours, and carry `HttpOnly`, `SameSite=Lax`, `Path=/`, and `Secure` (in production) flags.
- **KVKK Compliance (Turkish Law No. 6698)**:
  - `registration_submissions` PII (`full_name`, `contact_info`, `message`) MUST be restricted exclusively to authenticated admin endpoints and UI.
  - The public Visit & Contact form MUST visibly link to the multilingual `/privacy` KVKK Disclosure page and display the parent/guardian notice for minor Quran circle registrations.
  - Admin deletion of a submission MUST execute a permanent SQL `DELETE` immediately (no hidden soft-delete retention of deleted PII).
  - PII MUST be omitted or redacted from all application logs and error responses.
- **Transport Encryption**: Production deployments MUST terminate HTTPS/TLS 1.2+ via Caddy with automatic HTTP-to-HTTPS redirection for `hamzacami.com`. Outbound external fetches (Aladhan API, YouTube RSS) MUST use `https://` exclusively.

## 6. Version Control & AI Collaboration

### 6.1 Branching & Commit Conventions

- **Branch Naming**: Every implementation task MUST be developed on a dedicated branch named `feature/TASK-XXX-[brief-kebab-description]` (or `fix/TASK-XXX-[brief-kebab-description]` for defect fixes). Direct commits to `main` are prohibited during active task execution.
- **Commit Format**: All commits MUST follow Conventional Commits: `<type>(<scope>): <subject>` (e.g., `feat(events): enforce 2-hour post-start Istanbul archive cutoff`).
  - Approved types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `style`, `ci`.
  - Approved scopes: `i18n`, `db`, `prayer`, `events`, `series`, `submissions`, `settings`, `media`, `auth`, `public-ui`, `admin-ui`, `links`, `docker`, `ci`.

### 6.2 Progress Logging (AI State Management)

AI Agents MUST append to `progress.log` at the repository root after completing every atomic task. Existing entries MUST NEVER be overwritten or deleted. Format MUST be:

```yaml
- task_id: "TASK-001"
  status: "completed" | "failed" | "blocked"
  files_created: ["path/to/file.ts"]
  files_modified: ["path/to/other.ts"]
  schema_changes: ["Added 'guest_events' table with pub/start composite index"]
  notes: "Concise summary of implementation, verification commands run, and any runtime observations."
```

## 7. Compliance Gates & Enforcement

Every Pull Request, milestone review, and AI agent handoff MUST pass all four compliance gates sequentially before approval:

- **Gate 1: Build Integrity & Code Sanity Pass** — `tsc --noEmit`, `npm run lint`, `npx prettier --check .`, `npm run check:i18n`, `npx drizzle-kit check`, and `npm run build` MUST all pass with `0` errors and `0` warnings.
- **Gate 2: Architecture & Contract Compliance** — Code MUST strictly uphold `PLAN.md` layer boundaries (no DB access in UI, no Next.js imports in `src/services/domain`), exact SQLite schema/indexes, exact `/api/*` and `/api/admin/*` contracts, `Europe/Istanbul` time determinism, RTL/LTR logical Tailwind classes, and zero forbidden/hallucinated dependencies or Out-of-Scope features.
- **Gate 3: Real-World Verification & Manual Readiness Gate** — Completed functionality MUST be verified live against realistic data (including database persistence, WebP uploads, prayer/video fallback behavior, and Arabic/Turkish/English rendering) with reproducible manual verification steps ready for stakeholder sign-off.
- **Gate 4: Security & DoD Gate** — Zero hardcoded secrets, zero high/critical dependency vulnerabilities, strict KVKK PII isolation and log redaction, validated WebP upload/streaming paths, TSDoc comments on new public symbols, and an updated `progress.log` YAML entry confirming every item in Definition of Done (Section 4.4).
