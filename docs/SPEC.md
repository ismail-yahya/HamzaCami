# Software Specification Document: Hamza Mosque & Foundation Digital Portal

## 1. Executive Overview & Ubiquitous Language

The **Hamza Mosque & Foundation Digital Portal** is a multilingual public web portal and lightweight single-administrator management system for **HZ HAMZA CAMİİ YAPTIRMA VE YAŞATMA DERNEĞİ** (Turkish Ministry of Interior Registration No. `34-206-146`), located in Başakşehir, Istanbul. The system replaces a difficult-to-navigate legacy site by uniting daily local mosque operations (automated prayer and iqama schedules, free community services, facility accessibility details, and categorized service/program registration) with global educational access (ongoing lecture series, real-time multilingual translation guidance, automatically refreshed recorded lectures, and dynamic guest scholar events).

All public interfaces support **Arabic (default, RTL)**, **Turkish (LTR)**, and **English (LTR)**. Administrative controls are intentionally restricted to dynamic content (guest events, lecture series, key site settings, and internal registration records) so non-technical mosque staff can perform routine updates rapidly without risking visual layout corruption.

### Ubiquitous Language (Domain Glossary)

| Term                           | Definition                                                                                                                                                                                                                                               |
| :----------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Foundation / Association**   | `HZ HAMZA CAMİİ YAPTIRMA VE YAŞATMA DERNEĞİ`, the registered non-profit religious association operating Hamza Mosque (`34-206-146`).                                                                                                                     |
| **Istanbul Local Time**        | The authoritative local time zone (`Europe/Istanbul`) used for all prayer times, Hijri/Gregorian dates, Maghrib-relative lecture schedules, and automatic event lifecycle transitions.                                                                   |
| **Adhan Time**                 | The official call-to-prayer start time for each of the five daily prayers (Fajr, Dhuhr, Asr, Maghrib, Isha) and Sunrise, sourced from an official local prayer-time provider for Başakşehir.                                                             |
| **Iqama Time**                 | The actual congregation start time at Hamza Mosque, calculated automatically by adding a configurable **Iqama Offset** (in minutes) to the daily Adhan Time for each prayer (excluding Sunrise).                                                         |
| **Guest Event**                | A scheduled special lecture or visit by an external scholar. Exists in one of two public lifecycle states based on Istanbul Local Time: **Upcoming** (prior to and up to 2 hours after start time) or **Archived** (more than 2 hours after start time). |
| **Visiting Scholars Archive**  | The historical collection of published Guest Events whose start time has passed by more than 2 hours, optionally enriched with a recorded lecture link.                                                                                                  |
| **Lecture Series**             | An ongoing recurring educational program (weekly or monthly) categorized by audience (`General`, `Women`, or `Youth`), with either a fixed start time or an automatic **After Maghrib** calculated time.                                                 |
| **Localized Content Fallback** | The automatic display rule whereby dynamic content missing a translation in the visitor's active language renders its Arabic text (or the first available populated language) rather than appearing blank.                                               |
| **Registration Submission**    | A categorized inquiry or enrollment request submitted through the public Contact & Registration Form (Quran Circles, Ijazah Coordination, Life-Event Services, Volunteering, or General Inquiry) and stored internally for administrative follow-up.     |
| **Ijazah Program**             | A specialized Quran recitation mentorship pathway connecting qualified applicants with a certified scholar to earn an unbroken chain of narration (_Sanad_).                                                                                             |
| **Mobile Quick-Links Hub**     | A standalone-style, mobile-optimized portal view designed for social media profile links, surfacing the nearest upcoming Guest Event (when present) and top mosque actions.                                                                              |
| **KVKK Disclosure**            | The mandatory Turkish Personal Data Protection Law (Law No. 6698) privacy notice explaining how the Foundation collects, uses, and deletes personal data submitted via the portal.                                                                       |
| **Administrator**              | The single authenticated mosque staff account authorized to manage Guest Events, Lecture Series, Site Settings, and Registration Submissions.                                                                                                            |

---

## 2. User Scenarios & Workflows

### Scenario 1: Local Worshipper Checking Prayer Times & Discovering a Guest Event

1. A resident in Başakşehir opens the portal on a mobile phone; the portal loads in Arabic (RTL) by default.
2. On the Home View, the visitor reads the current Gregorian and Hijri date (Istanbul Local Time), sees the highlighted Next Prayer with a live remaining countdown, and views both Adhan and distinctly styled Iqama times.
3. Because a published Guest Event is scheduled in the future, a prominent Upcoming Guest Event card appears directly below prayer times displaying the scholar, lecture title, Istanbul date/time, women's prayer hall availability, real-time translation availability, a map directions action, and an add-to-calendar action.
4. The visitor switches the interface language to Turkish; the layout flips to LTR, static interface copy switches to Turkish, and the Guest Event displays its Turkish translation (or gracefully falls back to Arabic if Turkish text was not entered).

### Scenario 2: Online Multilingual Learner Following Weekly Series & Real-Time Translation

1. An international learner opens the portal, selects English (LTR), and navigates to the Programs View.
2. The learner reviews the compact weekly schedule table, where Maghrib-linked lectures display automatically calculated approximate Istanbul start times derived from today's Maghrib prayer.
3. The learner reviews the 3-step Real-Time Multilingual Translation Guide and launches the external live translation link.
4. The learner browses the Ongoing Lecture Series cards, expands a speaker's biography drawer, notes whether any series is temporarily marked `Paused`, and opens the lecture archive link.
5. Below the series, the learner views all chronologically ordered Upcoming Guest Events and browses the Visiting Scholars Archive to watch recorded past lectures.

### Scenario 3: Parent Registering a Child for Free Quran Circles (or Applicant Requesting Ijazah)

1. A neighborhood parent opens the Mosque Services View, explores the tabbed service categories (`Every Day`, `Every Week`, `Life Events`, `Throughout the Year`), and clicks the call-to-action to register for Quran Circles (or clicks `Request Ijazah Coordination` from the highlighted Ijazah card).
2. The portal navigates to the Visit & Contact View with the corresponding Request Category automatically pre-selected.
3. The parent reads the inline notice clarifying that children's registrations must use a parent or guardian's contact information, reviews the linked KVKK Privacy Disclosure, fills in full name, contact information, and message details, and submits the form.
4. The system validates all required inputs, persists the Registration Submission with initial status `New`, and displays a clear confirmation state.

### Scenario 4: Social Media Visitor Using the Mobile Quick-Links Hub

1. A follower taps the Foundation's profile link on social media and lands on the Mobile Quick-Links Hub.
2. When one or more published Upcoming Guest Events exist, a highlighted #1 action button displays the chronologically nearest event with date and speaker, linking to full details and directions.
3. When no Upcoming Guest Event exists (or once 2 hours have passed after the last event's start time), the #1 featured button is omitted cleanly without empty space, leaving the standard ordered links (Weekly Schedule & Prayer Times, Messaging Broadcast Channel, Mosque Location Map, Live Stream & Lecture Archive, Main Website) and social icons.

### Scenario 5: Administrator Managing Guest Events, Series, Settings & Registrants

1. The Administrator opens the Admin View, signs in with the single administrative credential set, and accesses four management areas: Guest Events, Lecture Series, Site Settings, and Registration Submissions.
2. **Event Lifecycle Management:** The Administrator creates a new Guest Event with guest name, localized titles, optional image, Istanbul date/time, and sets it to `Published`. The event immediately appears on the Home View (if nearest), the Mobile Quick-Links Hub (if nearest), and the Programs View. Two hours after its start time passes, it automatically disappears from upcoming placements and appears in the Visiting Scholars Archive, where the Administrator later edits the record to attach the recorded lecture video link.
3. **Series & Settings Updates:** During Ramadan, the Administrator switches a weekly Lecture Series status from `Active` to `Paused` without deleting its details, and updates the Fajr Iqama Offset in Site Settings, immediately updating calculated public Iqama times.
4. **Registrant Tracking:** The Administrator opens Registration Submissions, filters by category (`Quran Circles`) and status (`New`), updates a contacted applicant's status to `Contacted` and later `Resolved`, or permanently deletes a record upon a requester's KVKK deletion request.
5. The Administrator logs out when finished.

---

## 3. Functional Requirements & Acceptance Criteria (BDD Format)

### Feature: Multilingual Interface & Localized Content Fallback

**Priority**: Must  
**Description**: The portal must render all public pages in Arabic (default, RTL), Turkish (LTR), and English (LTR), persisting the visitor's language selection across navigation and applying deterministic fallback rules when dynamic content translations are incomplete.

**Scenario: Default language load and manual language switching**

- **Given** a first-time visitor opens any public page of the portal
- **When** the page finishes loading
- **Then** the interface renders in Arabic with Right-to-Left (RTL) layout direction
- **When** the visitor selects English from the global language switcher
- **Then** the interface updates to English with Left-to-Right (LTR) layout direction
- **And** navigating to another public page preserves English as the active language

**Scenario Outline: Dynamic content translation fallback**

- **Given** a published Guest Event or Lecture Series exists with Arabic text populated and <TargetLanguage> text left empty
- **When** a visitor views the page in <TargetLanguage>
- **Then** the system displays the <ExpectedDisplayedText> without rendering an empty field or broken card

**Examples**:
| TargetLanguage | ExpectedDisplayedText |
| Turkish | Arabic fallback text |
| English | Arabic fallback text |

---

### Feature: Daily Prayer & Configurable Iqama Schedule

**Priority**: Must  
**Description**: The Home View must automatically display Başakşehir daily prayer times (Adhan), current Gregorian and Hijri dates in Istanbul Local Time, calculated Iqama times using Administrator-configured offsets, and a live indicator highlighting the next upcoming prayer.

**Scenario: Displaying daily prayer and calculated iqama times**

- **Given** the official local prayer-time source provides today's Başakşehir times (e.g., Fajr `06:39`, Sunrise `08:10`, Dhuhr `13:02`, Asr `15:22`, Maghrib `17:43`, Isha `19:09`)
- **And** Site Settings configure Iqama offsets as Fajr `+30` minutes and Dhuhr/Asr/Maghrib/Isha `+10` minutes
- **When** a visitor views the Prayer Times card on the Home View
- **Then** the card displays today's Gregorian and Hijri dates in Istanbul Local Time
- **And** displays calculated Iqama times (`07:09`, `13:12`, `15:32`, `17:53`, `19:19`) visually distinguished from Adhan times, with no Iqama time shown for Sunrise
- **And** highlights the next upcoming prayer along with the remaining time until it begins

**Scenario: External prayer-time source is temporarily unavailable**

- **Given** the official local prayer-time source fails to respond
- **When** a visitor opens the Home View
- **Then** the system displays the most recently stored valid schedule data if available with a subtle staleness notice
- **And** if no stored schedule is available, displays a non-blocking localized error message without breaking the rest of the Home View

---

### Feature: Dynamic Guest Scholar Events & Automatic Archival Lifecycle

**Priority**: Must  
**Description**: Published Guest Events must surface automatically across the Home View, Programs View, and Mobile Quick-Links Hub while upcoming, and transition automatically into the Visiting Scholars Archive exactly 2 hours after their scheduled start time in Istanbul Local Time.

**Scenario: Multiple upcoming published guest events exist**

- **Given** two published Guest Events exist: Event A starting in 3 days and Event B starting in 10 days (Istanbul Local Time)
- **When** a visitor views the Home View and the Mobile Quick-Links Hub
- **Then** both views display only Event A (the chronologically nearest upcoming event)
- **When** the visitor views the Programs View
- **Then** the Upcoming Guest Events section displays both Event A and Event B in ascending chronological order
- **And** each upcoming event card provides a map directions action and an add-to-calendar action

**Scenario: Automatic transition from Upcoming to Visiting Scholars Archive**

- **Given** a published Guest Event started at `20:00` Istanbul Local Time
- **When** the current Istanbul Local Time reaches `22:01` (more than 2 hours after start time)
- **Then** the event no longer appears on the Home View or as the #1 button on the Mobile Quick-Links Hub
- **And** the event appears automatically in the Visiting Scholars Archive section on the Programs View

**Scenario: No upcoming published guest events exist**

- **Given** zero published Guest Events have a start time within the future or past 2 hours
- **When** a visitor opens the Home View or the Mobile Quick-Links Hub
- **Then** no upcoming event card or empty placeholder gap is rendered
- **When** the visitor opens the Programs View
- **Then** the Upcoming Events area displays a localized empty-state message inviting visitors to join the messaging broadcast channel for announcements

**Scenario Outline: Unpublished events remain hidden from public views**

- **Given** a Guest Event has `isPublished` set to `<PublishState>` and a future start time
- **When** a visitor accesses public pages
- **Then** the event visibility is `<PublicVisibility>`

**Examples**:
| PublishState | PublicVisibility |
| false | Hidden |
| true | Visible |

---

### Feature: Ongoing Lecture Series & Automatically Refreshed Recent Videos

**Priority**: Must  
**Description**: The portal must present ongoing Lecture Series with dynamic Maghrib-relative or fixed scheduling, status indicators (`Active`, `Paused`, `Hidden`), expandable speaker biographies, real-time translation instructions, and automatically refreshed recent recorded lectures.

**Scenario: Displaying ongoing lecture series with Maghrib-relative timing**

- **Given** an `Active` Lecture Series is configured with timing mode `After Maghrib` and today's Maghrib Adhan in Başakşehir is `17:43`
- **When** a visitor views the Weekly Schedule on the Home View or Programs View
- **Then** the system displays the series with an automatically computed approximate Istanbul start time derived from today's Maghrib prayer
- **And** on the Programs View, clicking the speaker biography toggle expands the scholar's biography inline

**Scenario Outline: Lecture Series status visibility behavior**

- **Given** a Lecture Series has status `<SeriesStatus>`
- **When** a visitor views the Home View and Programs View
- **Then** the display behavior is `<ExpectedBehavior>`

**Examples**:
| SeriesStatus | ExpectedBehavior |
| Active | Displayed normally in weekly summary and series cards |
| Paused | Displayed on Programs View with a clear Paused badge; excluded or badged in weekly summary |
| Hidden | Completely omitted from all public views |

**Scenario: Displaying automatically refreshed recent lectures with fallback**

- **Given** the official video channel provides recent lecture items
- **When** a visitor opens the Home View
- **Then** the portal displays the latest 3 to 4 recorded lectures alongside the visiting scholars highlight linking to the Programs View
- **And** if the external video channel is unreachable, previously stored recent items are shown or the section degrades gracefully without blocking the page

---

### Feature: Mosque Services, Institutional Identity & Privacy (KVKK) Information

**Priority**: Must  
**Description**: The portal must provide structured access to free mosque services, official institutional credentials, leadership and facility details, visitor accessibility guidance, and a multilingual Privacy Policy & KVKK Disclosure page.

**Scenario: Navigating categorized mosque services and triggering pre-filled registration**

- **Given** a visitor opens the Mosque Services View
- **When** the visitor switches between the four service categories (`Every Day`, `Every Week`, `Life Events`, `Throughout the Year`)
- **Then** each category displays its corresponding free mosque services accurately in the active language
- **When** the visitor clicks the Ijazah coordination call-to-action
- **Then** the portal navigates to the Visit & Contact View with `Ijazah Coordination` pre-selected as the Request Category

**Scenario: Accessing institutional transparency and KVKK privacy disclosure**

- **Given** a visitor is on any public page
- **When** the visitor selects the About View
- **Then** the page displays the foundation story and timeline, vision/mission/seven values, mosque statistics, facility icons (women's prayer hall, elevator, parking, library, wudu facilities, upper terrace), curated gallery scenes, leadership profiles, and the official legal entity card (`HZ HAMZA CAMİİ YAPTIRMA VE YAŞATMA DERNEĞİ`, `34-206-146`)
- **When** the visitor selects the Privacy Policy link from the footer or contact form
- **Then** the portal displays the multilingual Privacy Policy & KVKK Disclosure explaining data controller details, collected fields, processing purposes, guardian submission rules for minors, and deletion rights

---

### Feature: Categorized Contact & Registration Intake

**Priority**: Must  
**Description**: Visitors must be able to submit categorized inquiries and program/volunteer registrations on the Visit & Contact View, with clear validation, parent/guardian guidance for children's registrations, inline KVKK privacy reference, and internal persistence for administrative tracking.

**Scenario: Submitting a valid registration request**

- **Given** a visitor is on the Visit & Contact View
- **And** sees the inline KVKK privacy notice and the notice stating children's Quran circle registrations must be submitted with parent/guardian contact details
- **When** the visitor enters a full name, valid phone number or email address, selects one of the five mandatory Request Categories, enters message details, and submits the form
- **Then** the system creates a new Registration Submission record with status `New` and an Istanbul timestamp
- **And** displays a localized confirmation state acknowledging receipt of the request

**Scenario Outline: Rejecting incomplete or invalid registration submissions**

- **Given** a visitor is on the Visit & Contact View
- **When** the visitor submits the form with `<FullName>`, `<ContactInfo>`, `<Category>`, and `<Details>`
- **Then** the submission is `<Result>` with `<Feedback>`

**Examples**:
| FullName | ContactInfo | Category | Details | Result | Feedback |
| | +90 505 000 00 00 | Quran Circles | Child age 9 | Rejected | Validation error indicating Full Name required |
| Ahmet Yılmaz | | Quran Circles | Evening class | Rejected | Validation error indicating contact required |
| Ahmet Yılmaz | info@example.com | | General question | Rejected | Validation error indicating category required |
| Ahmet Yılmaz | +90 505 000 00 00 | Volunteering | Ramadan cooking team | Accepted | Confirmation message displayed |

---

### Feature: Mobile Quick-Links Hub

**Priority**: Must  
**Description**: The portal must provide a dedicated, mobile-first links page displaying the mosque's identity, optional #1 featured nearest upcoming Guest Event, prioritized core links, social platform icons, and official registration footer.

**Scenario: Viewing the Mobile Quick-Links Hub with an active upcoming event**

- **Given** a published Guest Event is scheduled in the future
- **When** a visitor opens the Mobile Quick-Links Hub
- **Then** the page renders the mosque branding and displays the nearest upcoming Guest Event as the prominent #1 action button
- **And** displays the ordered core links (Weekly Schedule & Prayer Times, Messaging Broadcast Channel, Mosque Location Map, Live Stream & Lecture Archive, Official Website), social icons, and legal registration number `34-206-146`

---

### Feature: Lightweight Single-Administrator Management Panel

**Priority**: Must  
**Description**: A single authenticated Administrator must be able to sign in and manage Guest Events, Lecture Series, Site Settings, and Registration Submissions from desktop or mobile devices without altering static institutional pages.

**Scenario: Single-administrator login and logout**

- **Given** an unauthenticated user attempts to access the Admin View
- **When** the page loads
- **Then** the system denies access to management views and presents a simple login form
- **When** the user submits valid single-administrator credentials
- **Then** the system grants access to the Admin View dashboard
- **When** the Administrator clicks Logout
- **Then** the administrative session ends and subsequent access requires signing in again

**Scenario: Creating and updating dynamic content (Events, Series, Settings)**

- **Given** the Administrator is authenticated in the Admin View
- **When** the Administrator creates or edits a Guest Event (with localized text, Istanbul date/time, optional guest image, optional post-event video link, and publish flag) and saves
- **Then** the changes immediately reflect on public views according to the event's publish state and 2-hour post-start lifecycle rule
- **When** the Administrator updates Iqama offsets or external links in Site Settings and saves
- **Then** public prayer calculations and external CTA links immediately reflect the updated values

**Scenario: Tracking, filtering, and deleting Registration Submissions**

- **Given** multiple Registration Submissions exist across different categories and statuses
- **When** the Administrator filters submissions by Request Category `Quran Circles` and status `New`
- **Then** only matching submissions are listed in reverse chronological order
- **When** the Administrator changes a submission's status from `New` to `Contacted` (or `Resolved` / `Archived`)
- **Then** the updated status persists immediately
- **When** the Administrator deletes a submission record and confirms deletion
- **Then** the record is permanently removed from the internal registrant list

**Scenario: Invalid administrator credentials**

- **Given** an unauthenticated user is on the Admin login form
- **When** the user submits an incorrect username or password
- **Then** access is denied and a clear authentication error message is displayed

---

## 4. Data Requirements & Entities

All entities below are defined logically and independently of underlying storage technology. Localized text attributes support three language slots (`ar`, `tr`, `en`), where `ar` is the primary fallback language.

### Entity: `GuestEvent`

Represents both Upcoming Guest Scholar Events and Archived Visiting Scholar appearances.

| Field Name         | Data Type                          | Required | Unique | Constraints / Validation                                                     |
| :----------------- | :--------------------------------- | :------- | :----- | :--------------------------------------------------------------------------- |
| `id`               | Identifier                         | Yes      | Yes    | Primary identifier                                                           |
| `title`            | LocalizedString (`ar`, `tr`, `en`) | Yes      | No     | At least one language populated (`ar` recommended); max 160 chars per locale |
| `speakerName`      | LocalizedString (`ar`, `tr`, `en`) | Yes      | No     | At least one language populated; max 120 chars per locale                    |
| `shortNote`        | LocalizedString (`ar`, `tr`, `en`) | No       | No     | Concise attendance/topic summary; max 300 chars per locale                   |
| `speakerImage`     | MediaReference                     | No       | No     | Valid image asset; displayed on event card and archive                       |
| `startsAt`         | DateTime (`Europe/Istanbul`)       | Yes      | No     | Determines Upcoming vs. Archived transition (`startsAt + 2 hours`)           |
| `recordedVideoUrl` | URL                                | No       | No     | Valid URL; optionally added post-event for Visiting Scholars Archive         |
| `isPublished`      | Boolean                            | Yes      | No     | Default `false`; controls public visibility                                  |
| `createdAt`        | DateTime                           | Yes      | No     | Auto-generated timestamp                                                     |
| `updatedAt`        | DateTime                           | Yes      | No     | Auto-updated timestamp                                                       |

### Entity: `LectureSeries`

Represents ongoing weekly or monthly educational programs.

| Field Name         | Data Type                           | Required    | Unique | Constraints / Validation                                                  |
| :----------------- | :---------------------------------- | :---------- | :----- | :------------------------------------------------------------------------ |
| `id`               | Identifier                          | Yes         | Yes    | Primary identifier                                                        |
| `title`            | LocalizedString (`ar`, `tr`, `en`)  | Yes         | No     | At least one language populated; max 160 chars per locale                 |
| `speakerName`      | LocalizedString (`ar`, `tr`, `en`)  | Yes         | No     | At least one language populated; max 120 chars per locale                 |
| `speakerBio`       | LocalizedString (`ar`, `tr`, `en`)  | No          | No     | Expandable biography; max 1,000 chars per locale                          |
| `description`      | LocalizedString (`ar`, `tr`, `en`)  | Yes         | No     | Concise 1–2 line summary; max 350 chars per locale                        |
| `coverImage`       | MediaReference                      | No          | No     | Valid image asset                                                         |
| `dayOfWeek`        | Enum (`Monday`..`Sunday`)           | Yes         | No     | Scheduled weekday                                                         |
| `timingMode`       | Enum (`AfterMaghrib`, `FixedTime`)  | Yes         | No     | Determines whether time calculates from daily Maghrib or uses `fixedTime` |
| `fixedTime`        | Time (`HH:mm`, `Europe/Istanbul`)   | Conditional | No     | Required when `timingMode` is `FixedTime`; ignored when `AfterMaghrib`    |
| `recurrence`       | Enum (`Weekly`, `Monthly`)          | Yes         | No     | Displayed recurrence badge                                                |
| `audienceCategory` | Enum (`General`, `Women`, `Youth`)  | Yes         | No     | Displayed target audience label                                           |
| `playlistUrl`      | URL                                 | No          | No     | Valid URL to live stream / recorded playlist                              |
| `status`           | Enum (`Active`, `Paused`, `Hidden`) | Yes         | No     | Controls public visibility and paused indicator                           |
| `displayOrder`     | Integer                             | Yes         | No     | Non-negative integer controlling sort order                               |

### Entity: `RegistrationSubmission` _(Contains PII)_

Stores public inquiries and program/volunteer registrations for internal administrative follow-up.

| Field Name        | Data Type                    | Required | Unique | Constraints / Validation                                                         |
| :---------------- | :--------------------------- | :------- | :----- | :------------------------------------------------------------------------------- |
| `id`              | Identifier                   | Yes      | Yes    | Primary identifier                                                               |
| `fullName`        | String **(PII)**             | Yes      | No     | 2–120 chars; represents parent/guardian when registering a minor                 |
| `contactInfo`     | String **(PII)**             | Yes      | No     | Valid phone number or email format; 5–120 chars                                  |
| `requestCategory` | Enum                         | Yes      | No     | One of: `QuranCircles`, `Ijazah`, `LifeEvents`, `Volunteering`, `GeneralInquiry` |
| `message`         | String **(PII)**             | Yes      | No     | 5–2,000 chars describing request or participant details                          |
| `status`          | Enum                         | Yes      | No     | Default `New`; one of: `New`, `Contacted`, `Resolved`, `Archived`                |
| `submittedLocale` | Enum (`ar`, `tr`, `en`)      | Yes      | No     | Captures active language used by submitter                                       |
| `submittedAt`     | DateTime (`Europe/Istanbul`) | Yes      | No     | Auto-generated submission timestamp                                              |

### Entity: `SiteSettings` _(Singleton)_

Stores operational parameters and configurable links without exposing static institutional copy to editing.

| Field Name              | Data Type          | Required | Unique | Constraints / Validation                                                    |
| :---------------------- | :----------------- | :------- | :----- | :-------------------------------------------------------------------------- |
| `fajrIqamaOffsetMin`    | Integer            | Yes      | No     | Default `30`; range `0`–`90` minutes                                        |
| `dhuhrIqamaOffsetMin`   | Integer            | Yes      | No     | Default `10`; range `0`–`60` minutes                                        |
| `asrIqamaOffsetMin`     | Integer            | Yes      | No     | Default `10`; range `0`–`60` minutes                                        |
| `maghribIqamaOffsetMin` | Integer            | Yes      | No     | Default `10`; range `0`–`60` minutes                                        |
| `ishaIqamaOffsetMin`    | Integer            | Yes      | No     | Default `10`; range `0`–`60` minutes                                        |
| `broadcastChannelUrl`   | URL                | Yes      | No     | Valid external URL for community alerts channel                             |
| `liveTranslationUrl`    | URL                | Yes      | No     | Valid external URL for real-time translation service                        |
| `videoChannelUrl`       | URL                | Yes      | No     | Valid external URL for official video channel                               |
| `mapLocationUrl`        | URL                | Yes      | No     | Valid external URL for mosque directions                                    |
| `contactPhone`          | String             | Yes      | No     | Mosque primary phone/messaging number                                       |
| `contactEmail`          | Email              | Yes      | No     | Mosque official email address                                               |
| `socialLinks`           | Key-Value Map      | No       | No     | Valid URLs for official social platforms                                    |
| `impactStats`           | Structured Numbers | No       | No     | Optional editable annual totals (students, Ramadan meals, followers, views) |

### Transient External Entities (Read-Only, Non-Editable by Admin)

- **`DailyPrayerSchedule`**: Logical daily record for Başakşehir containing `gregorianDate`, `hijriDate`, `fajrAdhan`, `sunrise`, `dhuhrAdhan`, `asrAdhan`, `maghribAdhan`, `ishaAdhan`, plus computed Iqama fields derived via `SiteSettings`.
- **`RecentVideoItem`**: Logical read-only list of 3–4 recent items from the official video channel containing `title`, `thumbnailUrl`, `videoUrl`, and `publishedAt`.

### Relationships & Data Privacy Rules

- `GuestEvent`, `LectureSeries`, `RegistrationSubmission`, and `SiteSettings` are independent logical aggregates with no mandatory foreign-key coupling.
- `DailyPrayerSchedule.maghribAdhan` dynamically informs the displayed approximate time of any `LectureSeries` where `timingMode = AfterMaghrib`.
- **PII Handling:** `RegistrationSubmission` fields (`fullName`, `contactInfo`, `message`) constitute Personal Identifiable Information under Turkish Law No. 6698 (KVKK), must never be exposed on any public page, and must support permanent deletion by the Administrator.

---

## 5. Interface Requirements & UI States

### Global Public Elements

- **Header / Navigation Bar:** Foundation identity, links to Home, Programs, Services, About, prominent Contact action, and a persistent Language Switcher (`AR` | `TR` | `EN`) that switches text and document direction (`RTL` for Arabic, `LTR` for Turkish and English).
- **Footer:** Concise mosque summary, official registration statement (`HZ HAMZA CAMİİ YAPTIRMA VE YAŞATMA DERNEĞİ`, `34-206-146`), quick links (including Mobile Quick-Links Hub and Privacy Policy / KVKK Disclosure), address/phone/email, and copyright notice.
- **Standalone Mobile Quick-Links Hub:** Omits the heavy global navigation bar in favor of a focused, mobile-first vertical card list with brand header, conditional #1 Upcoming Event button, prioritized core actions, social icons, and compact legal registration footer.

### Key Logical Interface States

| Interface / Component                       | Loading State                                      | Empty State                                                                             | Error State                                                                                           | Success / Ready State                                                                                                                      |
| :------------------------------------------ | :------------------------------------------------- | :-------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------- |
| **Daily Prayer & Iqama Card**               | Subtle placeholder shimmer for times and countdown | Not applicable (defaults to fallback or error)                                          | Shows stored recent schedule with subtle notice, or localized fallback message without blocking page  | Displays Gregorian & Hijri dates, highlighted Next Prayer + countdown, Adhan times, and distinctly styled Iqama times                      |
| **Upcoming Guest Event (Home & Links Hub)** | Omitted until resolved to avoid layout jump        | Completely hidden (zero visual gap)                                                     | Hidden silently so core navigation remains unaffected                                                 | Single prominent featured card/button for the chronologically nearest published event                                                      |
| **Upcoming Guest Events (Programs View)**   | Skeleton card placeholder                          | Localized message inviting visitors to join the messaging broadcast channel             | Non-blocking localized retry/notice message                                                           | Chronological list of all upcoming published events with map and add-to-calendar actions                                                   |
| **Recent Recorded Lectures**                | Compact 3–4 card skeleton strip                    | Hides automatic feed strip while retaining visiting scholars highlight and channel link | Displays stored recent items or graceful link directly to the official video channel                  | Renders 3–4 recent lecture thumbnails/titles linking externally                                                                            |
| **Contact & Registration Form**             | Submit button disabled with in-progress indicator  | Clean form with optional pre-selected category from inbound CTA                         | Inline field-level localized validation messages or submission failure banner retaining entered input | Clear confirmation state thanking the visitor and allowing a new submission                                                                |
| **Admin Submissions List**                  | Table/card loading indicator                       | Localized message stating no submissions match current filters                          | Non-destructive error banner if an update/delete action fails                                         | Filterable reverse-chronological list with inline status selector (`New`, `Contacted`, `Resolved`, `Archived`) and confirmed delete action |

---

## 6. Practical Operational & Quality Constraints

- **Time-Zone Determinism:** All schedule calculations (current date, Hijri date, Next Prayer countdown, Maghrib-relative lecture times, and the 2-hour post-start automatic event archival rule) must evaluate strictly against **Istanbul Local Time (`Europe/Istanbul`)**, regardless of the visitor's browser or hosting environment time zone.
- **Layout & Design Integrity:** Administrative forms must enforce field length limits and structured inputs so routine mobile edits by non-technical staff cannot corrupt public page layouts or typography across RTL and LTR languages.
- **Usability & Accessibility:** Public views must be fully responsive and legible on mobile devices for diverse age groups (including older neighborhood residents), supporting clean bidirectional layout mirroring between Arabic (RTL) and Turkish/English (LTR), clear contrast for Iqama highlights, and straightforward navigation.
- **KVKK Privacy & Data Minimization:** The portal must present an accessible multilingual Privacy Policy & KVKK Disclosure, collect only essential fields in `RegistrationSubmission`, clarify guardian submission for minors, restrict all PII viewing strictly to the authenticated Administrator, and allow permanent deletion of any submission record.
- **Resilience to External Dependencies:** Temporary unavailability of external prayer-time or video sources must degrade gracefully using stored recent data or clean fallback messages without causing full-page failures.
- **Simple Single-Admin Access Control:** Administrative views and mutation actions must be accessible only after signing in with the single administrative credential set and must provide a clear logout action, without introducing complex multi-user account management.
- **Media Hygiene:** Uploaded images for Guest Events and Lecture Series must be validated as valid image files and displayed cleanly across mobile and desktop screens without degrading page usability.

---

## 7. Scope Boundaries

### In Scope

- Multilingual public portal supporting **Arabic (default, RTL)**, **Turkish (LTR)**, and **English (LTR)** with automatic localized content fallback for dynamic records.
- Public views: **Home View**, **Programs & Lectures View**, **Mosque & Community Services View** (with 4 tabbed service groups and pre-filled registration CTAs), **About the Foundation View**, **Visit & Contact View**, **Mobile Quick-Links Hub**, and **Privacy Policy & KVKK Disclosure View**.
- Automated daily Başakşehir prayer times with configurable Iqama offsets, Gregorian/Hijri dates, and live Next Prayer countdown in Istanbul Local Time.
- Dynamic Guest Scholar Events featuring nearest-event highlighting on Home and Quick-Links Hub, full chronological listing on Programs, add-to-calendar support, and automatic archival exactly 2 hours after start time.
- Ongoing Lecture Series with `Active` / `Paused` / `Hidden` statuses, automatic Maghrib-relative or fixed timing, expandable speaker biographies, and real-time multilingual translation guidance.
- Automatically refreshed recent recorded lectures strip linking to the official video channel.
- Categorized Contact & Registration Form (5 mandatory categories, guardian notice for minors, inline KVKK disclosure link) storing submissions internally.
- Simple single-administrator login/logout panel for managing Guest Events, Lecture Series, Site Settings, and Registration Submissions (filtering by category/status, updating workflow status, and permanently deleting records).

### Explicitly Out of Scope

- **Online donations, payment processing, or bank/IBAN transfer workflows** _(intentionally excluded from this release)_.
- **Exporting Registration Submissions** (e.g., CSV or spreadsheet downloads) _(explicitly rejected during specification review)_.
- **Internal administrative notes** on Registration Submission records _(explicitly rejected during specification review)_.
- **Automated or instant administrative notifications** triggered by new form submissions _(explicitly rejected during specification review)_.
- **Anti-spam or bot-filtering mechanisms** on the public Contact & Registration Form _(explicitly rejected during specification review)_.
- **Urgent announcement banners** and dedicated Jumu'ah or Eid schedule overrides _(explicitly rejected during specification review)_.
- **Complex administrative authentication and security workflows**, including multi-role permissions (RBAC), user registration, password recovery flows, brute-force account lockouts, and security audit logging _(explicitly rejected during specification review)_.
- **Public user accounts, member portals, or community discussion forums**.
- **Administrative editing of static institutional copy or curated gallery photography** (remains fixed outside the admin panel to preserve design integrity).
