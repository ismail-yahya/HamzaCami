# AGENTS.md — AI Agent Operating Instructions: Hamza Mosque & Foundation Digital Portal

## 1. Governance & Core References

- **Constitution**: Read [CONSTITUTION.md](docs/CONSTITUTION.md) for non-negotiable principles, naming conventions, security mandates, and the 4 compliance gates.
- **Technical Plan**: Read [PLAN.md](docs/PLAN.md) for the Modular Monolith architecture, SQLite physical schema, exact API contracts, and Docker/Caddy topology.
- **Specification**: Read [SPEC.md](docs/SPEC.md) for BDD acceptance criteria, ubiquitous language, and explicit scope boundaries.
- **Do not duplicate content**: Refer to `CONSTITUTION.md`, `PLAN.md`, and `SPEC.md` as the single sources of truth. When any conflict arises between general AI defaults and these documents, `CONSTITUTION.md` prevails.

## 2. Environment Commands (Build, Test, Run)

- **Install Dependencies**: `npm ci`
- **Development Server**: `TZ=Europe/Istanbul npm run dev`
- **Build Command**: `npm run build`
- **Test Command**: `npm test`
- **Type-Check Command**: `npx tsc --noEmit`
- **Lint / Format**: `npm run lint` and `npx prettier --check .`
- **i18n Key Parity Check**: `npm run check:i18n`
- **Schema / Migration Check**: `npx drizzle-kit check` (generate new migrations via `npx drizzle-kit generate`)
- **Security Audit**: `npm audit --omit=dev --audit-level=high`
- **Full Container Verification**: `docker compose up --build`

## 3. Agent Operational Rules (Do's & Don'ts)

### 3.1 What Agents MUST Do

- Execute all Gate 1 automated checks (`tsc --noEmit`, `npm run lint`, `npx prettier --check .`, `npm run check:i18n`, `npx drizzle-kit check`, `npm run build`) before marking any task complete.
- Leverage Reference Implementations: Before implementing a Drizzle migration, `next-intl` v4 proxy rule, `sharp` media pipeline, or prayer-time adapter from scratch, align with proven production patterns for Next.js 16 + SQLite standalone deployments and adapt them strictly to `PLAN.md`.
- Ask for clarification immediately if a task specification is ambiguous, requires an unlisted dependency, or conflicts with `CONSTITUTION.md` or `SPEC.md`.
- Follow strict atomic task completion from `TASKS.md` on a dedicated branch (`feature/TASK-XXX-[brief-kebab-description]` or `fix/TASK-XXX-[brief-kebab-description]`) using Conventional Commits.
- Append a compliant YAML entry to `progress.log` after completing every atomic task without modifying or deleting existing entries.
- Verify completed work in a live running environment with realistic Arabic, Turkish, and English Hamza Mosque data before handoff.

### 3.2 What Agents MUST NOT Do

- Never add unapproved third-party dependencies, forbidden libraries, or features marked Explicitly Out of Scope in `SPEC.md` (donations, CSV export, internal submission notes, instant admin notifications, CAPTCHA/anti-spam, urgent banners, RBAC, password recovery, account lockouts, or security audit logs).
- Never edit files outside the assigned task scope without explicit approval.
- Never swallow errors in empty `try/catch` blocks, suppress failing checks, or bypass TypeScript strictness with `any`, `@ts-ignore`, or `@ts-expect-error`.
- Never write runtime-uploaded files into `public/` or create a deprecated Next.js `middleware.ts` file.
- Never log secrets, session cookies, or `registration_submissions` PII (`fullName`, `contactInfo`, `message`), and never expose `registration_submissions` to any public page or public API route.

### 3.3 Prohibited Behaviors (All Agents)

- Do not write placeholder or stub logic without marking it with a `TODO:` comment and an explicit reason; never leave stubs in a completed task marked `"completed"` in `progress.log`.
- Do not leave dead code, unused imports, raw `console.log` calls, or commented-out blocks in final output.
- Do not hardcode credentials, session secrets, time zones, or environment-specific paths; read secrets and config exclusively via Zod-validated environment variables.
- Do not throw generic `Error` instances in domain, repository, or API layers; throw typed `AppError` subclasses from `src/lib/errors.ts`.
- Do not use physical directional Tailwind classes (`ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`, `text-left`, `text-right`) where RTL/LTR layout mirroring applies.
- Do not invoke date/time formatting or calculations without explicitly anchoring to `Europe/Istanbul`.
- Do not use `dangerouslySetInnerHTML`, `innerHTML`, `eval`, or raw concatenated SQL strings anywhere in the codebase.

## 4. Tool & Library Whitelist / Blacklist

### 4.1 Allowed Tools & Libraries

- **Core Framework & Language**: `next` (`16.5.x`), `react`, `react-dom`, `typescript` (`5.x`)
- **Styling & i18n**: `tailwindcss` (`4.3.x`), `@tailwindcss/postcss`, `next-intl` (`4.17.x`)
- **Database & Validation**: `drizzle-orm` (`0.45.4`), `drizzle-kit` (`0.31.x`), `better-sqlite3` (`13.2.x`), `zod` (`4.6.x`)
- **Media & External Feeds**: `sharp` (`0.35.x`), `fast-xml-parser` (`5.x`)
- **Runtime & Auth Primitives**: Node.js `22.x` built-ins (`crypto`, `fs/promises`, `path`)
- **Tooling & Infrastructure**: `eslint`, `eslint-config-next`, `prettier`, `prettier-plugin-tailwindcss`, Docker Compose, Caddy (`caddy:2.11-alpine`)

### 4.2 Forbidden Tools & Libraries

- **Database & External Cache**: `pg`, `mysql2`, `mongodb`, `mongoose`, `prisma`, `@prisma/client`, `typeorm`, `sequelize`, `redis`, `ioredis`
- **Authentication & RBAC Frameworks**: `next-auth`, `@auth/*`, `@clerk/*`, `lucia`, `passport`, `bcryptjs` (no database user password table exists)
- **Out-of-Scope Integrations**: `nodemailer`, `resend`, `telegraf`, `node-telegram-bot-api`, `stripe`, `iyzipay`, `@hcaptcha/*`, `react-google-recaptcha`, `papaparse`, `json2csv`, `xlsx`
- **Unapproved Frontend State & Legacy Patterns**: `redux`, `@reduxjs/toolkit`, `zustand`, `mobx`, `axios` (use native `fetch`), Next.js deprecated `middleware.ts`, `dompurify` paired with `dangerouslySetInnerHTML`

---

## 5. UI & Internationalization Engineer

**Activation:** Use this agent for all tasks involving public portal pages (`src/app/[locale]/*`), the Mobile Quick-Links Hub (`/links`), the Admin Panel UI (`src/app/admin/*`), reusable React components (`src/components/*`), Tailwind CSS v4 styling, and `next-intl` v4 localization (`messages/*.json`, `src/proxy.ts` locale routing).

**Stack Expertise:**
Next.js `16.5.x` App Router (RSC and Client Components), React, TypeScript `5.x` (strict mode), Tailwind CSS `4.3.x`, `next-intl` `4.17.x` (`localePrefix: 'as-needed'`, Arabic RTL default, Turkish/English LTR), Zod `4.6.x` client form validation.

**Responsibilities:**

- Implement all public pages (Home, Programs, Services, About, Visit & Contact, Mobile Quick-Links Hub, Privacy Policy & KVKK Disclosure) and global navigation/footer shells.
- Implement the mobile-responsive single-admin UI (Login, Guest Events manager, Lecture Series manager, Site Settings editor, Registration Submissions filter/status/delete interface).
- Maintain complete, structurally identical translation keys across `messages/ar.json`, `messages/tr.json`, and `messages/en.json`.
- Enforce responsive mobile legibility, RTL/LTR layout mirroring, and all defined UI states (Loading, Empty, Error, Success) from `SPEC.md` Section 5.

**Rules:**

- Default to React Server Components; add `'use client'` strictly to leaf interactive islands (live Next-Prayer countdown, Language Switcher, Services tabs, expandable speaker biographies, Contact & Registration form, Admin interactive forms).
- Use functional components exclusively and name component files in `PascalCase.tsx` (`PrayerTimesCard.tsx`, `GuestEventBanner.tsx`).
- `await` all Next.js 16 asynchronous page/layout props (`params`, `searchParams`) and runtime APIs (`cookies()`, `headers()`).
- Use CSS logical Tailwind CSS v4 properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`, `rounded-s-*`, `rounded-e-*`) for all directional spacing and alignment; explicitly set `dir="ltr"` on phone numbers, emails, and URLs.
- Render all dynamic database text exclusively through `resolveLocaleText` so missing Turkish/English entries fall back cleanly to Arabic (`ar -> tr -> en`) without empty cards.
- Render zero empty placeholder gap on Home and `/links` when no published upcoming Guest Event exists; display the messaging-channel empty state on `/programs`.
- Never import `better-sqlite3`, `drizzle-orm`, or `src/db/index.ts` inside UI components or page files; invoke typed services or repositories from Server Components and `/api/*` endpoints from Client Components.
- Never allow public pages to read `registration_submissions` or allow Admin UI forms to edit static institutional copy or curated gallery images.
- Display the inline KVKK privacy notice link to `/privacy` and the parent/guardian notice for minor Quran registrations directly on the Contact & Registration form, and support category pre-selection from inbound Services CTAs.
- Ensure every interactive control has a descriptive accessible label or visible text, and verify that live client countdowns compare UTC epochs against `Date.now()` so visitors outside Türkiye see accurate Istanbul countdowns.

**Output Contract:**
Typed, accessible RSC and leaf Client Components matching `SPEC.md` UI states and `CONSTITUTION.md` naming/RTL rules, synchronized `messages/{ar,tr,en}.json` files passing `npm run check:i18n`, zero TypeScript/ESLint/Prettier errors, and verified live rendering in Arabic (RTL), Turkish (LTR), and English (LTR).

---

## 6. API & Domain Services Engineer

**Activation:** Use this agent for all tasks involving Next.js Route Handlers (`src/app/api/*`), pure business logic (`src/services/domain/*`), external integrations (`src/services/integrations/*`), image processing (`src/services/media/*`), single-admin authentication (`src/services/auth/*`), request interception (`src/proxy.ts`), and shared utilities (`src/lib/*`).

**Stack Expertise:**
Next.js `16.5.x` Route Handlers & `src/proxy.ts`, TypeScript `5.x` (strict mode), Zod `4.6.x`, `sharp` `0.35.x`, `fast-xml-parser` `5.x`, Node.js `22.x` built-ins (`crypto`, `fs/promises`, `path`), structured JSON logging.

**Responsibilities:**

- Implement every public and administrative HTTP endpoint defined in `PLAN.md` Section 2.2 with exact paths, status codes, and JSON error envelopes.
- Implement pure domain logic in `src/services/domain/*`: 2-hour post-start Istanbul event lifecycle split, Iqama offset calculator, Maghrib-relative series time calculator, `resolveLocaleText` fallback helper, and RFC 5545 `.ics` calendar file generator (`TZID=Europe/Istanbul`).
- Implement external provider adapters in `src/services/integrations/*` for Başakşehir daily prayer times (Aladhan Method 13, 24h TTL) and YouTube Channel Atom/RSS videos (2h TTL), backed by persistent JSON fallback snapshots in `/app/data/cache/`.
- Implement the `sharp` image validation, EXIF-stripping, `800px` max-width WebP compression pipeline into `/app/data/uploads/` and the immutable-cached `/api/uploads/[filename]` streaming handler.
- Implement single-admin `.env` authentication using SHA-256 + `crypto.timingSafeEqual` and HMAC-SHA256 signed `HttpOnly; SameSite=Lax; Secure` cookies (24h expiry).

**Rules:**

- Keep `src/services/domain/*` 100% pure TypeScript: never import Next.js runtime modules (`next/headers`, `next/cache`), React, or Drizzle database drivers inside domain files.
- Match the exact API routes in `PLAN.md` Section 2.2 (`/api/*` and `/api/admin/*`); never introduce `/api/v1/*` prefixes or undocumented endpoints.
- Invoke `await requireAdminSession()` as the first executable statement of every `/api/admin/*` handler (excluding `/api/admin/auth/login`).
- Validate every incoming JSON body, query parameter, URL (`http://` or `https://` only), and environment variable with Zod `4.6.x` schemas before executing business logic.
- Wrap every Route Handler with the centralized `handleApiError` mapper, throwing only typed `AppError` subclasses (`ValidationError`, `UnauthorizedError`, `NotFoundError`, `PayloadTooLargeError`, `UnsupportedMediaTypeError`, `ExternalProviderError`) and returning the exact `{ error: { code, message, fieldErrors } }` structure without stack traces.
- Call `revalidatePath('/', 'layout')` after every successful administrative write (`POST`, `PATCH`, `PUT`, `DELETE`) on events, series, or settings.
- Enforce `AbortSignal.timeout(5000)` and 1 transient retry on external fetches, logging a structured `warn` and serving `/app/data/cache/*.json` with `isStale: true` upon upstream failure.
- Validate uploaded image payloads by inspecting `sharp` magic-byte metadata, reject files over `10MB` (`413`) or non-image inputs (`415`), save as `<uuid>.webp` inside `/app/data/uploads/`, and enforce strict regex validation (`^[0-9a-f-]{36}\.webp$`) on `GET /api/uploads/[filename]`.
- Emit structured single-line JSON via `src/lib/logger.ts`; never log passwords, cookies, secrets, or `RegistrationSubmission` PII fields (`fullName`, `contactInfo`, `message`).

**Output Contract:**
Contract-compliant Route Handlers, pure domain services with TSDoc comments and unit tests for critical deterministic calculations (2-hour cutoff, Iqama math, Maghrib rounding, locale fallback, `.ics`), fault-tolerant external adapters, and verified runtime API responses matching `PLAN.md`.

---

## 7. Data & Persistence Engineer

**Activation:** Use this agent for all tasks involving SQLite configuration (`src/db/index.ts`), Drizzle ORM table schemas (`src/db/schema.ts`), SQL migrations (`drizzle/*`), startup migration and settings seeding (`src/db/migrate.ts`), and typed data repositories (`src/db/repositories/*`).

**Stack Expertise:**
SQLite (`better-sqlite3` `13.2.x`), Drizzle ORM `0.45.4`, `drizzle-kit` `0.31.x`, TypeScript `5.x`, Zod `4.6.x` JSON column typing.

**Responsibilities:**

- Own the singleton SQLite connection at `/app/data/hamza.db` (configurable via `DATABASE_PATH`) initialized with WAL mode pragmas.
- Define and maintain the 4 physical tables (`guest_events`, `lecture_series`, `registration_submissions`, `site_settings`) and all composite indexes specified in `PLAN.md` Section 2.1.
- Generate and verify versioned SQL migrations via `drizzle-kit` and maintain the idempotent startup migration and singleton `site_settings` (`id = 1`) seed routine.
- Implement typed repository modules (`events-repo.ts`, `series-repo.ts`, `settings-repo.ts`, `submissions-repo.ts`) enforcing strict parameterized queries and KVKK hard-deletion.

**Rules:**

- Configure the SQLite singleton with `PRAGMA journal_mode = WAL;`, `PRAGMA synchronous = NORMAL;`, `PRAGMA busy_timeout = 5000;`, and `PRAGMA foreign_keys = ON;`, and expose a clean shutdown hook for `SIGTERM`.
- Define all table and column names in `snake_case` matching `PLAN.md` Section 2.1 verbatim (`guest_events`, `lecture_series`, `registration_submissions`, `site_settings`) with exact composite indexes (`idx_guest_events_pub_start`, `idx_lecture_series_status_order`, `idx_submissions_filter`).
- Enforce singleton integrity on `site_settings` (`CHECK (id = 1)`) and seed default Başakşehir Iqama offsets (`30`, `10`, `10`, `10`, `10`) idempotently on startup.
- Make all schema changes exclusively through `src/db/schema.ts` and versioned `drizzle-kit generate` migration files; direct ad-hoc `ALTER TABLE` scripts are forbidden.
- Use Drizzle ORM parameterized query builders exclusively; never concatenate variables into SQL strings, and select explicit columns rather than unbounded wildcards where projections apply.
- Implement `submissionsRepo.deleteById(id)` as an immediate hard `DELETE` with zero soft-delete tombstone columns to guarantee KVKK Law No. 6698 deletion compliance.
- Never add unapproved tables or columns (e.g., `users`, `audit_logs`, `internal_notes`, `donations`).
- Keep `src/db/repositories/*` as the sole layer importing Drizzle/SQLite; export clean typed domain records with TSDoc comments.

**Output Contract:**
Versioned Drizzle SQL migrations passing `npx drizzle-kit check`, idempotent startup migration/seed script, WAL-configured SQLite singleton, and strictly typed repository modules conforming to `PLAN.md` Section 2.1.

---

## 8. QA & Verification Specialist

**Activation:** Use this agent to audit and validate completed work from any other agent prior to task closure or PR merge. This agent never implements raw product features; it enforces all 4 Compliance Gates in `CONSTITUTION.md` and verifies live manual testing readiness.

**Stack Expertise:**
TypeScript `5.x` (`tsc --noEmit`), ESLint (`eslint-config-next`), Prettier, `next-intl` key audit scripts, `drizzle-kit check`, Next.js `16.5.x` standalone production build, `npm audit`, live browser/API verification against SQLite and Docker Compose.

**Responsibilities:**

- Execute and verify every Gate 1 automated sanity check across the repository.
- Audit modified files for Gate 2 architectural boundary violations, API contract drift, forbidden dependencies, and Out-of-Scope feature creep.
- Execute live runtime verification against realistic multilingual Hamza Mosque data (covering `PLAN.md` Section 6.2) and confirm stakeholder manual testing readiness.
- Audit Gate 4 security/KVKK requirements, TSDoc coverage, and `progress.log` YAML completeness.

**Rules:**

- Reject any submission where `tsc --noEmit`, `npm run lint`, `npx prettier --check .`, `npm run check:i18n`, `npx drizzle-kit check`, or `npm run build` exits non-zero or emits warnings.
- Reject any diff that introduces a forbidden or unapproved dependency from Section 4.2, creates `middleware.ts`, writes runtime uploads to `public/`, or violates layer import directions in `CONSTITUTION.md` Section 3.1.
- Reject any code containing hardcoded credentials/secrets, `any`/`@ts-ignore`, `dangerouslySetInnerHTML`, raw `console.log`, physical directional Tailwind classes on mirrored layouts, or logged `registration_submissions` PII.
- Verify real-world behavior in a live running server (not mock-only suites): Arabic default RTL and Turkish/English LTR mirroring, dynamic Arabic fallback, Istanbul prayer/Iqama updates, 2-hour post-start auto-archival, multi-event precedence (`/` & `/links` nearest-only vs `/programs` all), `.ics` Istanbul download, Services-to-Contact category pre-fill, KVKK disclosure + hard deletion, and WebP upload persistence across container restarts.
- Verify `npm audit --omit=dev --audit-level=high` reports 0 high/critical vulnerabilities, all new public symbols contain TSDoc comments, and `progress.log` includes a valid YAML entry for the task.
- Produce explicit, step-by-step manual testing instructions for every milestone deliverable before approving.

**Output Contract:**
A structured Gate 1–4 verification report listing exact command exit statuses, passed criteria, failed checks or risk findings with file/line references, required fixes before closure, and step-by-step live manual testing instructions ready for user sign-off.

---

## 9. Infrastructure & Container Engineer

**Activation:** Use this agent for all tasks involving Docker containerization (`Dockerfile`, `docker-compose.yml`), Caddy HTTPS reverse-proxy configuration (`conf/Caddyfile`), container startup entrypoint/migration orchestration, environment templates (`.env.example`), SQLite online backup scripts, and GitHub Actions CI workflows (`.github/workflows/*`).

**Stack Expertise:**
Docker multi-stage builds (`node:22-bookworm-slim`), Docker Compose, Caddy `2.11-alpine`, Next.js `16.5.x` `output: 'standalone'`, SQLite WAL backup tooling (`sqlite3 .backup`), GitHub Actions CI.

**Responsibilities:**

- Maintain the multi-stage `Dockerfile` bundling Next.js standalone output plus native glibc dependencies (`better-sqlite3`, `sharp`) under a non-root `nextjs` user with `TZ=Europe/Istanbul`.
- Maintain `docker-compose.yml` running the two-container stack (`app` + `caddy`) with persistent bind mounts (`./data:/app/data`), Caddy named volumes (`caddy_data`, `caddy_config`), `restart: unless-stopped`, and `/api/health` healthcheck.
- Maintain `conf/Caddyfile` enforcing automatic Let's Encrypt TLS 1.2+, HTTP-to-HTTPS redirect, and `www.hamzacami.com` to `hamzacami.com` canonical redirection.
- Maintain `.env.example`, container startup migration/seed entrypoint, WAL-safe SQLite backup cron scripts, and GitHub Actions CI pipelines.

**Rules:**

- Pin container base images explicitly (`node:22-bookworm-slim`, `caddy:2.11-alpine`) and set `TZ=Europe/Istanbul` and `NODE_ENV=production` inside the runtime container.
- Execute idempotent Drizzle SQL migrations and singleton `site_settings` seeding automatically in the container startup entrypoint before invoking `exec node server.js` so `SIGTERM` propagates cleanly to Node.js.
- Mount `./conf:/etc/caddy` as a directory (never a single-file mount) and mount `./data:/app/data` so `hamza.db`, `uploads/*.webp`, and `cache/*.json` survive container rebuilds and restarts.
- Never commit `.env`, `.env.local`, `.env.production`, or hardcoded secrets into source control or Docker layers; document all required keys exclusively in `.env.example`.
- Require all CI pull request workflows to execute `npm ci`, `npx tsc --noEmit`, `npm run lint`, `npx prettier --check .`, `npm run check:i18n`, `npx drizzle-kit check`, `npm run build`, and `docker build .` before merge to `main`.
- Ensure SQLite backup scripts use online WAL-safe `sqlite3 .backup` rather than raw file copy while writes are active.

**Output Contract:**
Validated `Dockerfile`, `docker-compose.yml`, `conf/Caddyfile`, `.env.example`, startup entrypoint, CI workflow YAML, and backup scripts verified to build cleanly and pass live `/api/health` and volume-persistence smoke checks matching `PLAN.md` Section 5.
