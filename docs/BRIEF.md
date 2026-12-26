# Project Brief: Hamza Mosque & Foundation Digital Portal

## 1. Executive Summary

### 1.1 Project Purpose & Vision Statement

For local worshippers in Başakşehir, Istanbul, and global learners seeking accessible Islamic education, the Hamza Mosque & Foundation Digital Portal is a multilingual community and educational web portal that replaces a difficult-to-navigate legacy website with intuitive access to daily prayer and iqama times, free mosque services, live-translated lectures, and guest scholar events, while keeping ongoing management effortless for mosque staff.

### 1.2 Business Objectives & Success Metrics

- **Improve Visitor Usability & Navigation:** Replace the legacy site so visitors reliably locate prayer schedules, lecture programs, mosque services, and visitor directions.
  - _Leading indicators:_ Navigation task completion rate (`[TBD — needs input]`); click-through rate to live broadcasts, real-time translation guides, and messaging alert channels.
  - _Lagging indicators:_ Reduction in routine phone inquiries (`[TBD — needs input]`) and growth in Quran circle, Ijazah, and volunteer registrations above the current baseline of 340+ students (`[TBD — needs input]`).
- **Streamline Non-Technical Content Administration:** Enable mosque administrators to publish guest scholar events, adjust ongoing lecture series, update iqama offsets, and track registrant records quickly from mobile devices without disrupting page layouts.
  - _Leading indicator:_ Routine schedule or event updates completed in under two minutes without developer assistance.
  - _Lagging indicator:_ Zero expired event announcements remaining visible after completion.

## 2. Problem Statement & User Analysis

### 2.1 Core User Problems & Pain Points

- **Poor Usability and Unclear Guidance:** The existing website is difficult to use and fails to direct visitors clearly to core needs such as congregation start times, facility access, or class registration. The root cause is disorganized navigation rather than insufficient community programming.
- **Language and Event Discovery Barriers:** The mosque serves roughly 1,000 Friday worshippers, 150 daily attendees, and over 243,000 digital followers across multiple languages. Non-Turkish speakers face barriers understanding sermons and lectures without clear real-time translation guidance, while special guest scholar visits risk being missed or left outdated online.
- **Operational Overhead:** Mosque leadership needs a reliable way to maintain dynamic schedules and track student and volunteer sign-ups without complex editorial tools. _How might we provide a clear, multilingual community portal that stays current automatically and protects design consistency during routine staff updates?_

### 2.2 Target Audience & User Personas

- **Primary Persona — Local Worshipper & Neighborhood Resident:** Families, youth, women, and older residents in Başakşehir with moderate digital comfort using primarily mobile devices. Goals: verify daily prayer and iqama times, find location and accessibility details (elevator, women's prayer hall, parking), register for free Quran classes or Ijazah, arrange life-event services, and volunteer. Frustrations: confusing navigation on the current site and unclear registration paths.
- **Secondary Persona — Online Multilingual Learner:** Arabic-, Turkish-, and English-speaking students worldwide following structured weekly/monthly lecture series, guest scholar talks, and live-translated broadcasts.
- **Secondary Persona — Mosque Administrator:** One to two non-technical staff members updating events, series statuses, iqama offsets, and reviewing registrant records from mobile devices.
- **Negative Persona:** Online donors seeking financial contribution workflows, users expecting paid memberships or personal social accounts, and large editorial teams requiring multi-role publishing permissions.

## 3. Solution Overview & Scope

### 3.1 Proposed Solution & Key Capabilities

The portal unites Hamza Mosque's neighborhood services with its global educational reach through a clean, multilingual experience backed by minimal administrative controls.

- **Core Capabilities (MVP):**
  - _Multilingual Portal & Institutional Identity:_ Clear, guided access in Arabic, Turkish, and English covering official legal credentials (`34-206-146`), mosque history, facilities, and visitor directions (solves navigation confusion and builds institutional trust).
  - _Automated Prayer, Iqama & Recent Media Display:_ Daily prayer schedules adjusted by configurable iqama offsets alongside automatically refreshed recent lectures (solves manual upkeep and outdated content).
  - _Dynamic Guest Events & Lecture Schedules:_ Highlighted upcoming guest scholar events that transition automatically into a speaker archive after completion, plus structured weekly/monthly series listings and real-time translation guidance (solves missed events and language barriers).
  - _Mosque Services & Registration Tracking:_ Organized overview of free daily, weekly, life-event, and seasonal programs paired with categorized inquiry/registration forms and an internal administrative record of registrants (solves fragmented sign-ups).
  - _Mobile Quick-Links Hub & Single-Admin Controls:_ Dedicated mobile links directory for social profiles and a protected single-administrator interface for managing events, lecture series, key settings, and registration records.
- **Enhancement Capabilities (Nice to Have):**
  - Configurable annual community impact statistics (e.g., student counts, seasonal meals, follower totals); additional enhancements `[TBD — needs input]`.

### 3.2 Scope Boundaries

- **In Scope:** Multilingual public portal covering core institutional information, automated prayer/iqama schedules, ongoing lecture series, dynamic guest scholar events and archive, mosque services, categorized contact/registration intake, and a mobile quick-links hub; single-administrator management of dynamic schedules, key links/offsets, and an internal registrant tracking record.
- **Out of Scope:** Online donations, payment processing, or bank transfer flows (intentionally excluded); public user accounts, self-service logins, or multi-role administrative permissions; administrative editing of static institutional copy or photo galleries; community forums or automated mass-marketing tools.

### 3.3 Constraints, Assumptions & Dependencies

- **Constraints:** Operated by a registered non-profit religious association (HZ HAMZA CAMİİ YAPTIRMA VE YAŞATMA DERNEĞİ) where all mosque services are strictly free; must minimize ongoing maintenance and hosting complexity; all scheduling and automatic event transitions operate strictly in Istanbul local time.
- **Business Assumptions:** Administrators have smartphone access to publish events and follow up on registrant records; accurate multilingual copy will be provided and approved by the foundation.
- **Technical Assumptions:** Administrative inputs must be structured to prevent layout breakage; external prayer and media feeds must support stored fallback data to preserve responsiveness.
- **External Dependencies:** Official local prayer-time source, external real-time multilingual translation service, video hosting channel, messaging broadcast channel, and interactive mapping service.

## 4. Risk Assessment & Mitigation

- **Multilingual Content Inconsistency (High Probability / High Impact):** Publishing dynamic events or lecture updates in only one language could leave other language views incomplete. _Mitigation:_ Guide administrators to provide translations during entry and display clean fallback content when a translation is pending.
- **Time Zone & Schedule Drift (Medium Probability / High Impact):** Incorrect local time handling could display inaccurate iqama times or hide active events prematurely. _Mitigation:_ Standardize all time calculations to Istanbul local time and verify iqama offsets periodically against mosque practice.
- **Unaddressed Registration Records (Medium Probability / High Impact):** Stored Quran, Ijazah, volunteer, or life-event requests could sit unreviewed. _Mitigation:_ Pair internal registration storage with immediate administrative notifications for every new submission.
- **External Feed Disruptions (Medium Probability / Medium Impact):** Temporary outages in prayer-time, video, or translation providers could degrade core sections. _Mitigation:_ Display stored recent data with clear fallback guidance until connectivity recovers.
