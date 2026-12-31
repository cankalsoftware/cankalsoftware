# Phase 1 Plan: First-Party Tool & Journey Analytics + Private Supabase Admin Dashboard

> **Status:** Planning Complete — Awaiting Supabase Account Setup  
> **Owner:** Cankal Software and IT Consultancy Ltd. (`cankalsoftware.com`)  
> **Compliance Baseline:** UK GDPR, Data Protection Act 2018, UK PECR, Google Consent Mode v2, OWASP Top 10 (2026)  
> **Analytics Stack:** First-Party Supabase (Postgres + Auth, London `eu-west-2`) + GA4 Custom Events (**No PostHog EU Cloud**)  
> **Future Scope:** Schema pre-prepared for Phase 2 A/B testing (`experiment_id`, `variant`)

---

## 1. Executive Summary & Architectural Principles

This plan establishes how **CankalSoftware** will monitor every free tool page, every meaningful clicked element, daily usage volumes, and sequential visitor movement (for example: *which buttons and pages visitors click right after running a tool*)—all **without** using PostHog EU Cloud and **without** collecting personal data.

### Core Architectural Choices

1. **Dual-Layer First-Party Telemetry + GA4 Parity:**
   - **Primary Store (First-Party Supabase Postgres, `eu-west-2` London):** Receives validated, anonymised interaction events via a same-origin Next.js Route Handler (`/api/analytics/collect`).
   - **Secondary Reporting (GA4 Custom Events):** Fired in parallel from the exact same `src/lib/analytics.ts` helper (`gtag('event', ...)`) so Search Console and GA4 attribution remain synchronised.
   - **Server-Side Cookieless Tool Totals:** Existing tool API routes (`/api/aeo-scan`, `/api/health-scan`, `/api/vulnerability-scan`, `/api/owasp-scan`, `/api/cve-tracker`) increment a strictly anonymous daily aggregate counter (`event_date`, `tool_name`, `outcome`, `total_count`) with zero cookies, zero IPs, and zero visitor identifiers—giving 100% accurate daily usage volumes even when visitors reject optional cookies or use ad-blockers.

2. **Strict Same-Origin CSP Preservation:**
   - All browser-to-Supabase traffic flows strictly through Next.js server-side Route Handlers (`/api/analytics/collect`, `/api/admin/auth/*`, `/api/admin/analytics/*`).
   - The browser **never** talks directly to `*.supabase.co`. This preserves the existing A+ nonce-based `Content-Security-Policy` (`connect-src 'self'`) in `src/proxy.ts` with zero additional third-party origins exposed in client headers.

3. **Zero Personal Data Principle (Privacy by Design):**
   - Analytics tables **never** store names, email addresses, telephone numbers, raw IP addresses, scanned target domains/URLs, uploaded `.eml`/`.msg` email contents, contact-form bodies, or cross-site tracking cookies.
   - Query strings are stripped from `page_path` before storage so URL parameters can never accidentally leak personal details or tokens.

4. **Phase 2 A/B Testing Readiness (No Re-Migration Later):**
   - Nullable `experiment_id` and `variant` columns are included in `public.analytics_events` from day one so future experimentation requires no breaking schema changes.

---

## 2. Supabase Account Setup & Environment Checklist (Owner Action)

Complete these steps when creating the CankalSoftware Supabase project:

1. **Create Project:**
   - Region: **Europe (London — `eu-west-2`)** for UK GDPR data residency.
   - Generate and store a strong database password in a password manager.
2. **Harden Supabase Authentication:**
   - Navigate to **Authentication → Providers / Sign In**:
     - Keep **Email** enabled.
     - **Disable "Allow new users to sign up"** (owner accounts are created manually only; public registration must be impossible).
   - Enable **Multi-Factor Authentication (TOTP / Authenticator App)** under **Authentication → Multi-Factor**.
   - Create the single owner administrator account manually via **Authentication → Users → Add User** (with Auto Confirm enabled).
   - Recommended: Configure a short session/JWT expiry and require a strong password (14+ characters).
3. **Configure Environment Variables (`.env` & Production Host — Never Commit):**
   ```env
   # Server-side only — DO NOT prefix with NEXT_PUBLIC_
   SUPABASE_URL=https://<your-project-ref>.supabase.co
   SUPABASE_ANON_KEY=<your-anon-key>
   SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>

   # Strict comma-separated allowlist of authorised owner admin email(s)
   ADMIN_ALLOWED_EMAILS=owner@cankalsoftware.com

   # Optional toggle to disable analytics writes in local dev
   ANALYTICS_ENABLED=true
   ```
   > **Security Rule:** `SUPABASE_SERVICE_ROLE_KEY` must **never** be imported into any Client Component (`"use client"`), exposed via `NEXT_PUBLIC_*`, or logged to console/error responses. It is used strictly on the server inside `/api/analytics/collect`, `/api/*-scan` counter updates, and scheduled retention cleanup.
4. **Packages to Install During Implementation:**
   - `@supabase/supabase-js`
   - `@supabase/ssr`
   - Optional lightweight charting library (e.g. `recharts`, or zero-dependency responsive SVG charts to keep client bundle weight minimal).

---

## 3. Data Model & Supabase Postgres Schema

Run the following SQL migration in the Supabase SQL Editor once the project is created.

```sql
-- 1. Consented on-page interaction & navigation events (ZERO PII)
create table if not exists public.analytics_events (
  id              bigserial primary key,
  created_at      timestamptz not null default now(),
  event_date      date not null default (now() at time zone 'Europe/London')::date,

  -- Ephemeral random per-tab UUID stored in sessionStorage ONLY after Analytics consent.
  -- Automatically cleared when the browser tab closes; never tracks across visits/devices.
  flow_id         uuid not null,
  step_index      smallint not null default 1 check (step_index >= 1),

  -- Normalised pathname only (query strings stripped before write)
  page_path       text not null check (char_length(page_path) <= 160),

  -- Strict event allowlist
  event_name      text not null check (
    event_name in (
      'page_view',
      'tool_scan_started',
      'tool_scan_completed',
      'button_click',
      'tab_switch',
      'cta_click',
      'book_action',
      'form_submitted'
    )
  ),

  -- Semantic tool/element metadata (static UI constants only, never user-typed input)
  tool_name       text check (tool_name is null or char_length(tool_name) <= 64),
  element_id      text check (element_id is null or char_length(element_id) <= 80),
  element_label   text check (element_label is null or char_length(element_label) <= 80),

  -- Previous step snapshot for fast "what was clicked right after Tool X?" queries
  prev_event_name text check (prev_event_name is null or char_length(prev_event_name) <= 40),
  prev_element_id text check (prev_element_id is null or char_length(prev_element_id) <= 80),

  -- Coarse non-identifying context
  referrer_domain text check (referrer_domain is null or char_length(referrer_domain) <= 100),
  device_class    text check (device_class is null or device_class in ('desktop', 'tablet', 'mobile')),

  -- Reserved for Phase 2 A/B testing (unused in Phase 1)
  experiment_id   text check (experiment_id is null or char_length(experiment_id) <= 64),
  variant         text check (variant is null or char_length(variant) <= 32)
);

-- Performance indexes for daily breakdowns, element leaderboards & journey steps
create index if not exists idx_analytics_events_date_page
  on public.analytics_events (event_date desc, page_path);

create index if not exists idx_analytics_events_date_tool_element
  on public.analytics_events (event_date desc, tool_name, element_id);

create index if not exists idx_analytics_events_flow_step
  on public.analytics_events (flow_id, step_index);

create index if not exists idx_analytics_events_prev_next
  on public.analytics_events (event_date desc, tool_name, prev_element_id, element_id);

-- 2. Strictly cookieless server-side daily tool aggregate counters (NO cookies, NO IDs, NO PII)
create table if not exists public.analytics_daily_tool_counts (
  event_date   date not null default (now() at time zone 'Europe/London')::date,
  tool_name    text not null check (char_length(tool_name) <= 64),
  outcome      text not null check (outcome in ('started', 'completed', 'error')),
  total_count  integer not null default 0 check (total_count >= 0),
  primary key (event_date, tool_name, outcome)
);

-- Atomic increment RPC callable exclusively by server-side service role
create or replace function public.increment_daily_tool_count(
  p_tool_name text,
  p_outcome   text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.analytics_daily_tool_counts (event_date, tool_name, outcome, total_count)
  values ((now() at time zone 'Europe/London')::date, p_tool_name, p_outcome, 1)
  on conflict (event_date, tool_name, outcome)
  do update set total_count = public.analytics_daily_tool_counts.total_count + 1;
end;
$$;

revoke all on function public.increment_daily_tool_count(text, text) from public, anon, authenticated;
grant execute on function public.increment_daily_tool_count(text, text) to service_role;

-- 2b. Best-of-Both-Worlds Split: Strictly cookieless daily element/button aggregate counts
-- NO cookies, NO localStorage/sessionStorage, NO IP/PII, NO session or flow IDs
create table if not exists public.analytics_daily_element_counts (
  event_date    date not null default (now() at time zone 'Europe/London')::date,
  tool_name     text not null check (char_length(tool_name) <= 64),
  page_path     text not null check (char_length(page_path) <= 160),
  event_name    text not null check (
    event_name in (
      'page_view',
      'tool_scan_started',
      'tool_scan_completed',
      'button_click',
      'tab_switch',
      'cta_click',
      'book_action',
      'form_submitted'
    )
  ),
  element_id    text not null check (char_length(element_id) <= 80),
  element_label text not null default '' check (char_length(element_label) <= 80),
  total_count   integer not null default 0 check (total_count >= 0),
  primary key (event_date, tool_name, page_path, event_name, element_id)
);

create index if not exists idx_analytics_daily_el_date_tool
  on public.analytics_daily_element_counts (event_date desc, tool_name, event_name);

create or replace function public.increment_daily_element_count(
  p_tool_name     text,
  p_page_path     text,
  p_event_name    text,
  p_element_id    text,
  p_element_label text default ''
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.analytics_daily_element_counts (
    event_date,
    tool_name,
    page_path,
    event_name,
    element_id,
    element_label,
    total_count
  )
  values (
    (now() at time zone 'Europe/London')::date,
    coalesce(nullif(left(trim(p_tool_name), 64), ''), 'other'),
    coalesce(nullif(left(trim(p_page_path), 160), ''), '/'),
    p_event_name,
    coalesce(nullif(left(trim(p_element_id), 80), ''), p_event_name),
    left(coalesce(trim(p_element_label), ''), 80),
    1
  )
  on conflict (event_date, tool_name, page_path, event_name, element_id)
  do update set
    total_count = public.analytics_daily_element_counts.total_count + 1,
    element_label = case
      when excluded.element_label <> '' then excluded.element_label
      else public.analytics_daily_element_counts.element_label
    end;
end;
$$;

revoke all on function public.increment_daily_element_count(text, text, text, text, text) from public, anon, authenticated;
grant execute on function public.increment_daily_element_count(text, text, text, text, text) to service_role;

-- 3. Strict Row-Level Security (RLS) — ZERO public/anon access
alter table public.analytics_events enable row level security;
alter table public.analytics_daily_tool_counts enable row level security;
alter table public.analytics_daily_element_counts enable row level security;

-- No SELECT/INSERT/UPDATE/DELETE policies granted to anon or public.
-- All public writes go through server-side Next.js /api/analytics/collect (validated + rate-limited).
-- All admin reads go through authenticated server routes verifying Supabase session + ADMIN_ALLOWED_EMAILS.

-- 4. Automatic Data Minimisation: Rolling 12-month retention helper
-- Schedule monthly via Supabase pg_cron (or Edge Function / manual job)
create or replace function public.purge_old_analytics_events()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  deleted_rows integer;
begin
  delete from public.analytics_events
  where event_date < ((now() at time zone 'Europe/London')::date - interval '365 days');
  get diagnostics deleted_rows = row_count;
  return deleted_rows;
end;
$$;

revoke all on function public.purge_old_analytics_events() from public, anon, authenticated;
grant execute on function public.purge_old_analytics_events() to service_role;
```

---

## 4. Event Tracking Taxonomy & Visitor Movement Capture

### Unified Client Helper (`src/lib/analytics.ts`)

Create a single small client helper exposing:
- `trackEvent(payload)`:
  1. **Private Route Hard Exclusion:** Immediately returns without touching storage or firing network requests if `pathname.startsWith('/admin')` or `pathname.startsWith('/book/companion')`.
  2. **UK PECR Consent Gate:** Reads `localStorage.getItem('cankal_cookie_consent_v2')`. If `analytics !== true`:
     - Does **not** create or read `sessionStorage` (`cankal_analytics_flow_id`).
     - Does **not** send any request to `/api/analytics/collect`.
     - Does **not** fire custom GA4 events.
  3. **Live Consent Listener:** Subscribes to `window.addEventListener('cankal:consent-updated', ...)` emitted by `CookieConsentBanner.tsx`. If a visitor withdraws consent, `cankal_analytics_flow_id` and step counters are wiped from `sessionStorage` immediately.
  4. **Sequential Flow Tracking:** Stores only:
     - `cankal_analytics_flow_id` (random `crypto.randomUUID()`)
     - `cankal_analytics_step_index` (incremented integer)
     - `cankal_analytics_last_event` (`{ event_name, element_id }`) — populates `prev_event_name` / `prev_element_id` for instant one-query transition reporting.
  5. **Non-Blocking Delivery:** Uses `navigator.sendBeacon('/api/analytics/collect', blob)` with `fetch(..., { keepalive: true })` fallback so clicks that trigger route transitions are never dropped.
  6. **GA4 Mirroring:** Calls `window.gtag?.('event', event_name, { tool_name, element_id, page_path })` in parallel.

### Ingestion Endpoint Security (`src/app/api/analytics/collect/route.ts`)
- Accepts `POST` JSON only with a strict payload size cap (e.g. `<= 2 KB`).
- Validates `Origin` / `Referer` belongs to `cankalsoftware.com` (or `localhost` in development).
- Rejects obvious bot/crawler User-Agents (without storing the User-Agent string).
- Normalises `page_path` (strips query strings/hashes; blocks `/admin*` and `/book/companion*`).
- Validates `event_name` against the exact allowlist and enforces string length limits.
- Applies lightweight in-memory rate limiting per burst window to prevent event flooding.
- Writes using `SUPABASE_SERVICE_ROLE_KEY` and returns `204 No Content`.

### Per-Page Instrumentation Map

| Route / Component | `tool_name` | Tracked Events & Semantic `element_id`s | Privacy Guard |
| :--- | :--- | :--- | :--- |
| `/aeo-scanner` (`AeoScannerWidget.tsx`) | `aeo-scanner` | `tool_scan_started` (`aeo_run_scan_btn`), `tool_scan_completed` (`aeo_result`), `button_click` (copy/report buttons), `cta_click` (`aeo_remediation_cta`) | Never log scanned domain or report content |
| `/health-check` (`HealthScannerWidget.tsx`) | `health-check` | `tool_scan_started` (`health_run_scan_btn`), `tool_scan_completed` (`health_result`), `tab_switch` (category tabs), `cta_click` (`health_fix_cta`) | Never log scanned domain |
| `/vulnerability-check` (`VulnerabilityScannerWidget.tsx`) | `vulnerability-check` | `tool_scan_started` (`vuln_run_scan_btn`), `tool_scan_completed` (`vuln_result`), `button_click` (export/toggle), `cta_click` (`vuln_remediation_cta`) | Never log scanned domain or CVE findings |
| `/cve-tracker` | `cve-tracker` | `page_view`, `tab_switch` (severity filters), `button_click` (CVE detail expand / advisory link) | Static CVE ID/action category only |
| `/owasp-check` (`OwaspScannerWidget.tsx`) | `owasp-check` | `tool_scan_started` (`owasp_run_scan_btn`), `tool_scan_completed` (`owasp_result`), `tab_switch` (risk rows), `cta_click` (`owasp_remediation_cta`) | Never log target URL |
| `/email-analysis` (`EmailScannerWidget.tsx`) | `email-analysis` | `tool_scan_started` (`email_analyse_btn`), `tool_scan_completed` (`email_result`), `tab_switch` (SPF/DKIM/URL tabs), `cta_click` (`email_security_cta`) | Strictly client-side parsing — zero email content, headers, or addresses ever transmitted |
| `/ai-governance` | `ai-governance` | `button_click` (readiness checklist toggles), `tool_scan_completed` (`ai_gov_selfcheck_done`), `cta_click` (consultation & linked tool clicks) | Never log checklist answers individually if sensitive |
| `/price-guide` & `/contact` (`PriceGuideSection.tsx`) | `price-guide` | `tab_switch` (`price_filter_all` / `price_filter_b2c` / `price_filter_b2b`), `button_click` (section jump pills), `cta_click` (`price_enquire_<service_id>`) | Static tier slug only |
| `/book` | `book` | `book_action` (`book_front_cover`, `book_back_cover`, `book_companion_open`, `book_chapter_expand`, `book_enquire_cta`) | Never track `/book/companion` key or contents |
| `/contact` | `contact` | `form_submitted` (`contact_submit_success`, tagged with coarse source tool/service slug) | Never log name, email, or message text |
| Global (`Navbar.tsx`, `Footer.tsx`) | `navigation` | `cta_click` (nav links, Tools dropdown selections, social icon clicks) | Standard link IDs only |

---

## 5. Private Admin Dashboard & Supabase Login (Non-Indexed, Non-Tracked, Owner-Only)

### Route Map
- `src/app/admin/login/page.tsx` — Email/password login card (+ TOTP MFA challenge step when enabled), styled with the existing `GlassContainer` aesthetic.
- `src/app/admin/page.tsx` — Server redirect to `/admin/analytics`.
- `src/app/admin/analytics/page.tsx` — Private owner-only analytics dashboard.
- `src/app/admin/layout.tsx` — Dedicated layout exporting `noindex, nofollow` metadata and omitting public nav/footer links if desired.
- `src/app/api/admin/auth/login/route.ts` — Authenticates via Supabase Auth server-side, verifies `user.email` is in `ADMIN_ALLOWED_EMAILS`, sets `HttpOnly`, `Secure`, `SameSite=Lax` session cookies via `@supabase/ssr`.
- `src/app/api/admin/auth/logout/route.ts` — Signs out and clears Supabase session cookies.
- `src/app/api/admin/analytics/summary/route.ts` — Protected API returning aggregated KPIs, daily charts, element click leaderboards, and next-click transition matrices.

### 5-Layer "Non-Indexed & Non-Tracked" Hardening

| Layer | File | Exact Configuration |
| :--- | :--- | :--- |
| **1. Robots Exclusion** | `src/app/robots.ts` | Add `"/admin"`, `"/api/admin"`, and `"/api/analytics"` to `disallow` for `*` **and** explicit AI/search crawlers (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`, `Yandex`). |
| **2. HTTP Response Headers** | `next.config.ts` | Apply `companionNoIndexHeaders` (`X-Robots-Tag: noindex, nofollow, noarchive, nosnippet` + `Cache-Control: private, no-store, max-age=0`) to `/admin/:path*`, `/api/admin/:path*`, and `/api/analytics/:path*`. |
| **3. Page Metadata** | `src/app/admin/layout.tsx` | Export `robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } }`. |
| **4. Zero Discovery Links** | `sitemap.ts`, `indexnow/route.ts`, `llms.txt`, `llms-full.txt`, `Navbar.tsx`, `Footer.tsx` | Never list `/admin`, `/admin/login`, or `/admin/analytics` anywhere in public navigation, sitemaps, IndexNow URL lists, or LLM knowledge files. |
| **5. Zero Tracking on Admin Routes** | `src/app/layout.tsx` (via a small `PublicTrackers` client component checking `usePathname()`) + `src/lib/analytics.ts` | Do **not** mount GA4, Meta Pixel, `CookieConsentBanner`, or first-party event tracking whenever `pathname.startsWith('/admin')`. This guarantees owner visits never pollute visitor analytics and private admin URLs never leak to Google or Meta. |

### Authentication & Defence-in-Depth Security
- **Edge/Proxy Gate (`src/proxy.ts`):** Intercept `/admin/:path*` (excluding `/admin/login`). Check Supabase session cookie and redirect unauthenticated requests immediately to `/admin/login` before rendering any dashboard HTML.
- **Server-Side Re-Verification:** Every Admin Server Component and `/api/admin/*` Route Handler calls `supabase.auth.getUser()` (never trusting `getSession()` alone on the server) **and** verifies `user.email` matches `ADMIN_ALLOWED_EMAILS` (case-insensitive exact match).
- **Brute-Force Protection:** Rate-limit `/api/admin/auth/login` (e.g., max 5 failed attempts per 15 minutes) and optionally verify Google reCAPTCHA v3 on login submissions.
- **No Sensitive Caching:** Every `/api/admin/*` response sets `Cache-Control: private, no-store, max-age=0`.

### Admin Dashboard Views (`/admin/analytics`)
1. **Date Range Selector:** Today, Last 7 Days, Last 30 Days, Last 90 Days, Custom Date Range (grouped in `Europe/London` timezone).
2. **KPI Summary Strip:**
   - Total Tool Scans — *Cookieless Server Ground Truth* (all users)
   - Total Consented Interactions — *First-Party Event Log* (opted-in visitors)
   - Most Clicked Element in Period
   - Tool-to-Contact Conversions (`form_submitted`)
3. **Daily Activity Chart & Table:** Day-by-day series filterable by `tool_name`, `page_path`, and `element_id`.
4. **Element Click Leaderboard:** Ranked table of buttons, tabs, and CTAs per page showing total clicks, share of page clicks (%), and active days.
5. **Post-Tool Movement / "Next Click" Flow Matrix:** Select any starting tool or element (e.g. `Vulnerability Check → scan completed`) to inspect the top immediate next clicks and next pages (`prev_element_id` → `element_id` / `page_path`), directly answering *how visitors move after using a tool*.
6. **Lead Attribution Summary:** Counts of `contact_form_submitted` grouped by referring tool page or Price Guide service tier.
7. **CSV Export:** One-click download of the currently filtered aggregated summary table (zero PII).

---

## 6. UK GDPR & PECR Compliance Updates (Required Before Launch)

Because CankalSoftware offers **AI Security, OWASP, and UK GDPR/PECR Website Health Audits**, the website's own consent handling and legal notices must be exemplary and updated **before** enabling client-side tracking.

### A. `src/components/CookieConsentBanner.tsx` Updates
1. **Emit Live Consent Event:** Dispatch `window.dispatchEvent(new CustomEvent("cankal:consent-updated", { detail: consent }))` inside `handleAcceptAll`, `handleRejectNonEssential`, `handleSavePreferences`, and initial load.
2. **Clear Flow State on Opt-Out:** Whenever `analytics` is `false` (on Reject Non-Essential or toggled off in preferences), immediately call:
   - `sessionStorage.removeItem("cankal_analytics_flow_id")`
   - `sessionStorage.removeItem("cankal_analytics_step_index")`
   - `sessionStorage.removeItem("cankal_analytics_last_event")`
3. **Update Analytics Category Copy:**
   - Title: **Website & Tool Usage Analytics (First-Party & Google Analytics 4)**
   - Description: *"Helps us understand which free tools and buttons are used and how visitors move between pages, using anonymised non-personal identifiers only. We never track personal details, names, emails, or scanned contents."*

### B. `src/app/cookie-policy/page.tsx` Updates
1. Update `lastUpdated` date to the implementation date.
2. Update **Section 2B (Performance & Analytics Cookies)** to disclose **first-party anonymous tool usage and on-page navigation analytics** alongside Google Analytics 4, explicitly confirming both require opt-in consent under UK PECR / Google Consent Mode v2.
3. Update **Section 3 (Detailed Cookie & Storage Inventory Table)** to include:
   - `cankal_cookie_consent_v2` | `cankalsoftware.com (Local Storage)` | `Essential / Necessary` | `Persistent (until cleared)` | `Stores your UK PECR & Google Consent Mode v2 privacy preferences.`
   - `cankal_analytics_flow_id` | `cankalsoftware.com (Session Storage)` | `Analytics / Performance (Opt-In)` | `Current browser tab only` | `Random, non-personal identifier created only after Analytics consent is granted to measure anonymised button clicks and page-to-page navigation sequences.`
   - `cankal_analytics_step_index` & `cankal_analytics_last_event` | `cankalsoftware.com (Session Storage)` | `Analytics / Performance (Opt-In)` | `Current browser tab only` | `Maintains sequence order of anonymised clicks within the current tab so we can improve tool navigation flow.`
   - Footnote clarifying that administrator session cookies (`sb-*`) apply strictly to authorised company staff accessing private admin routes and are **never** set for public visitors.
4. Add a clear note in **Section 4** explaining visitors can withdraw or update consent at any time using the floating cookie settings icon in the bottom-left corner.

### C. `src/app/privacy-policy/page.tsx` Updates
1. Update `lastUpdated` date to the implementation date.
2. **Section 2 (Data We Collect):** Add a dedicated bullet for **Anonymised Tool Usage & On-Page Movement Analytics**:
   - Explains that with Analytics consent, we record anonymous page views, button clicks, and navigation sequences using a temporary per-tab identifier.
   - Confirms we also maintain strictly anonymous, cookieless server-side daily counters (date + tool name + count only) with no cookies, IP addresses, or visitor identifiers.
   - Explicitly states **no personal details, IP addresses, scanned URLs/domains, or uploaded email contents** are stored in analytics records.
3. **Section 3 (Lawful Bases — Article 6 UK GDPR):**
   - **Consent (Art. 6(1)(a) & UK PECR Reg. 6):** First-party consented click/journey analytics and GA4.
   - **Legitimate Interests (Art. 6(1)(f)):** Strictly anonymous, non-personal aggregate daily tool-run counters used for service reliability and capacity planning.
4. **Section 4 (Data Sharing & Third-Party Sub-processors):**
   - Add **Supabase Inc. (Europe — London `eu-west-2` region):** Managed PostgreSQL database and administrative authentication hosting strictly anonymised website telemetry and private staff access control under Data Processing Agreement safeguards.
5. **Section 6 (Data Retention & Security Standards):**
   - Specify **12-month (365-day) rolling retention** for granular anonymised `analytics_events` records, automatically purged thereafter whilst retaining only non-personal daily aggregate counts.

---

## 7. Implementation Roadmap (Ordered Steps)

| Step | Owner | Deliverable | Exit Check |
| :--- | :--- | :--- | :--- |
| **1. Supabase Setup** | Ali | Create `eu-west-2` project, disable public sign-ups, enable TOTP MFA, add admin user, populate `.env` | Env vars set locally & on hosting provider (not committed) |
| **2. Database Migration** | Ali / Dev | Execute Section 3 SQL schema, indexes, RLS, RPC, and purge function | Verify RLS enabled & zero `anon` policies |
| **3. Compliance First** | Dev | Update `CookieConsentBanner.tsx`, `cookie-policy/page.tsx`, `privacy-policy/page.tsx` | Consent reject clears `sessionStorage`; policies accurately list Supabase & storage keys |
| **4. Tracking Core** | Dev | Create `src/lib/analytics.ts`, `/api/analytics/collect`, server-side counter calls in `/api/*-scan`, and instrument all tool/CTA widgets | Zero CSP errors; no PII sent in network payloads |
| **5. Admin Auth & Dashboard** | Dev | Build `/admin/login`, `/admin/analytics`, `/api/admin/**`, `src/proxy.ts` guard, `robots.ts` / `next.config.ts` / tracker exclusions | Unauthenticated `/admin` redirects to `/admin/login`; `X-Robots-Tag: noindex` present; GA4/Meta omitted on `/admin/*` |
| **6. Verification & QA** | Dev | End-to-end consent, journey, security, ESLint, `tsc --noEmit`, and `npm run build` checks | 0 lint/type/build errors; owner traffic excluded from analytics |

---

## 8. Phase 2 Preview: Future A/B Testing Architecture

Once **2–4 weeks** of clean baseline data have been collected in `/admin/analytics`, Phase 2 can layer A/B testing directly onto this foundation with minimal effort:

1. **Add `public.experiments` table** (`id`, `name`, `page_path`, `status`, `variants` JSONB with weights, `primary_goal_element_id`, `started_at`, `ended_at`).
2. **Deterministic First-Party Assignment:** Assign consented visitors (or stateless random variant per request) to `control` / `variant_b` inside Next.js server components or middleware and pass `experiment_id` + `variant` into `trackEvent(...)`.
3. **High-Impact Initial Tests (Recommended Order):**
   - Post-scan CTA test on the highest-traffic diagnostic tool (e.g. generic *"Contact Us"* vs. *"Request a Fixed-Price Remediation Walkthrough"*).
   - `/price-guide` default tab test (`All Services` vs. `Business & SME (B2B)`).
   - Lead-capture friction test (link to `/contact` vs. inline quick-enquiry card beneath scan results).
4. **Admin Results Panel:** Compare conversion rate (`variant` → `cta_click` / `form_submitted`) with minimum sample-size guards before declaring a winner.
