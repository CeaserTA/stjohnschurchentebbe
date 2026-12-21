# 04 — Product Requirements (PRD)

Requirement IDs are stable; reference them in commits and tasks (e.g. `feat(MEM-2): member registration step 1`).
Priority: **P0** = launch-critical, **P1** = important, **P2** = nice to have. Phase numbers refer to `11-implementation-plan.md`.

The feature set below is the project owner's list (carried over from the legacy README), extended with gaps found while reviewing the live site (marked ➕).

---

## WEB — Public website (Phase 1)

| ID | Requirement | Pri | Acceptance criteria |
|----|-------------|-----|---------------------|
| WEB-1 | Redesigned site with the structure in `03` §5.0, using migrated content | P0 | All pages exist; content from every old page in `02` §2 is carried over; no placeholder/lorem text; old URLs 301-redirect |
| WEB-2 | Responsive, accessible, fast per `03` §6–8 | P0 | Lighthouse targets met on Home, Ministries, Give |
| WEB-3 | Global header: Visit, Worship, Get Involved, About, News, with **Register** and **Give** buttons; footer with contacts, hours, newsletter, privacy, terms | P0 | Present on every page; mobile drawer works by keyboard |
| WEB-4 | Home page "What's on" pulls next events/announcements from DB; sensible empty state | P0 | Shows nearest 3 active items; if none, shows weekly programme prompt |
| WEB-5 | Weekly programme page driven by DB (not hard-coded) | P0 | Editable in admin; Sunday services shown as list incl. Sunday School times |
| WEB-6 | Ministries index (filter by category) + detail pages | P0 | 28 ministries seeded from `02` §7; each has slug, tagline, description, optional leader/photo/meeting time |
| WEB-7 | Sacraments index + detail pages | P1 | 4 sacraments; content flagged `[CONTENT NEEDED]` until supplied |
| WEB-8 | Sermons archive: thumbnail, date, title, speaker, scripture (optional), **specific YouTube link**; "Watch live" button | P0 | Paginated; filter by year/series |
| WEB-9 | News & updates (blog) with article pages, author, date, image | P0 | Slugs preserved from old site where possible |
| WEB-10 | Gallery with albums + lightbox | P1 | Lazy-loaded; captions optional |
| WEB-11 | Team page; FAQs shown on Plan Your Visit | P1 | DB-driven |
| WEB-12 | Plan Your Visit page (service times, directions, map, what to expect, FAQs) | P1 | Map loads on interaction |
| WEB-13 | Contact form → stored + emailed to office; spam protection | P0 | Honeypot + throttle; success state; stored in `contact_messages` |
| WEB-14 | ➕ **Prayer request form** (exists today) | P0 | Name optional, request text, "keep private" toggle; goes to a restricted inbox visible to roles with `prayer.view`; never shown publicly |
| WEB-15 | Newsletter subscribe (footer + forms) → MailerLite | P0 | Double-submit safe; throttle 5/min/IP; success + error states; unsubscribe link works |
| WEB-16 | SEO: meta, OG, JSON-LD, sitemap.xml, robots.txt | P1 | Validates in Rich Results test |
| WEB-17 | ➕ Giving info page with copy-to-clipboard for merchant codes / account numbers | P0 | Values come from settings (`04` SET-1); online form added in Phase 6 |
| WEB-18 | Cookie/privacy notice + Privacy Policy & Terms pages | P1 | Required before collecting member data |

## CMS — Content management ➕ (Phases 2–3)

The live site is edited through `/stadmin`. The new admin must replace it.

| ID | Requirement | Pri | Acceptance criteria |
|----|-------------|-----|---------------------|
| CMS-1 | CRUD for news posts (rich text, image, publish/unpublish, schedule, slug) | P0 | Editor role can publish without developer |
| CMS-2 | CRUD for sermons (title, date, speaker, scripture, series, YouTube URL, thumbnail auto-fetched or uploaded) | P0 | Thumbnail can default from YouTube video ID |
| CMS-3 | CRUD for programme items and weekly timetable | P0 | Reorderable; day/time/audience fields |
| CMS-4 | CRUD for team, ministries, sacraments, FAQs, gallery albums/images | P1 | Drag-to-reorder where relevant |
| CMS-5 | Image upload pipeline: validate type/size, strip EXIF GPS, generate responsive variants, require alt text | P0 | ≤ 5 MB upload; WebP variants created |
| CMS-6 | Site settings: church name, contacts, hours, social links, giving accounts, hero content | P0 | One settings screen; changes reflected site-wide (cached, busted on save) |

---

## AUTH — Accounts (Phases 2 and 4)

| ID | Requirement | Pri | Acceptance |
|----|-------------|-----|-----------|
| AUTH-1 | Login/logout, password reset, email verification for admin/staff | P0 | Cookie sessions per `06`; throttled |
| AUTH-2 | **Optional** member account: members can create an account tied to their member record, using phone or email | P1 | Account linking verified (match on phone/email + one-time code) so one cannot claim someone else's record |
| AUTH-3 | Roles & permissions per `05` | P0 | Policy tests for each role |
| AUTH-4 | Staff 2FA (TOTP) | P2 | Phase 8 |
| AUTH-5 | Login via phone OTP (SMS) for members without email | P2 | Depends on SMS provider (`09`) |

---

## MEM — Member management (Phase 4; registration UI in Phase 1) — *the core reason for the project*

### MEM-1 Member registration (public, QR-accessible) — P0
Replaces the paper form. Multi-step on mobile; single page on desktop.

**Fields** [CONFIRMED]: the same as the old system's registration form (project owner's decision, D-09).

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| Full name | text | ✅ | |
| Date of birth | date | ✅ | Not in the future |
| Gender | male / female | ✅ | |
| Marital status | single / married / divorced / widowed | ✅ | |
| Phone number | E.164 | ✅ | |
| Email address | email | ❌ | Unique if given; needed for a login account |
| Residential address | textarea | ❌ | Hint: "Village & Zone" |
| Date joined | date | ✅ | Not in the future |
| Cell (Zone) | North / East / South / West | ✅ | Stored as a cell group |
| Profile photo | image | ❌ | ≤ 5 MB |
| Create login account | checkbox + password + confirm | ❌ | Password min 8; needs email |
| Newsletter | checkbox | ❌ | Unticked by default |
| Consent to data processing | checkbox + text | ✅ | Not on the old form; added for data protection (Q-11) |

**Acceptance:** valid submission creates a `members` record with status `pending` (or `active` per Q-05) and a unique **member number** (e.g. `SJE-2026-000123`); a confirmation screen + (if email/phone) message is shown; admin notification created (NTF-1); duplicate phone/email detected with a friendly "you may already be registered" path; works on 360px; no account required; form state survives a failed submit.

### MEM-2 Office-assisted registration — P0
Secretary can register someone from paper/walk-in in under 2 minutes (compact form, keyboard-friendly, "save & add another"). Bulk **CSV import** of existing paper-digitised records with validation report (P1).

### MEM-3 Member profile & edit — P0
Member (with account) or staff can edit details; changes audited. Profile image upload with validation (jpg/png/webp, ≤ 5 MB), old image removed.

### MEM-4 Member directory (admin) — P0
Searchable, filterable (cell, group, ministry, gender, age band, status, joined date), sortable, paginated; export CSV/Excel (permission-gated); member detail page showing profile, groups, registrations, (finance roles only) giving summary, audit trail.

### MEM-5 Member lifecycle — P1
Statuses: `pending → active → inactive/transferred/deceased`; soft delete with reason. (Pastoral sensitivity: "deceased" notes are restricted.)

### MEM-6 Households/family links — P2 ➕
Link spouse/children for family giving & event registration. **Q-06.**

### MEM-7 Member analytics — P1
Counts by cell/group/ministry/age band/gender, new members per month, active vs inactive, birthdays this month (opt-in), newsletter subscribers.

---

## EVT — Events & announcements (Phase 5)

| ID | Requirement | Pri | Acceptance |
|----|-------------|-----|-----------|
| EVT-1 | Admin CRUD for events & announcements (type: event/announcement; category; title; slug; description; rich content; date/time/location; starts_at/ends_at; image) | P0 | Legacy merged announcements into `events` with a `type` — keep that |
| EVT-2 | Pin, activate/deactivate, expiry date (auto-hide after `expires_at`) | P0 | Scheduler hides expired; pinned appear first |
| EVT-3 | Bulk actions: delete, activate, deactivate, pin | P1 | Confirmation modal; audited |
| EVT-4 | Public events list (upcoming/past) and detail page | P0 | Filters by category/date; view counter |
| EVT-5 | **Event registration** for members and guests (guest: first/last name, phone, optional email); optional capacity & registration deadline | P0 | Duplicate registration prevented (same phone+event); confirmation shown; admin sees list; export CSV |
| EVT-6 | **Registration QR code** per event | P0 | See QR-1 |
| EVT-7 | Event image upload | P1 | CMS-5 pipeline |
| EVT-8 | ➕ Optional questions per event (e.g. Medical Camp: services needed) | P2 | |
| EVT-9 | ➕ Add-to-calendar (.ics) on event page | P2 | |

## SVC — Services, classes & sacrament requests (Phase 5)

Legacy "services" = church services/programmes that can have a **fee** and **payment tracking**. On the live site the closest real needs are: *Confirmation class registration, Baptism, Holy Matrimony, Holy Communion preparation, Church magazine purchase*.

| ID | Requirement | Pri | Acceptance |
|----|-------------|-----|-----------|
| SVC-1 | Admin CRUD for services (name, description, schedule, fee, `is_free`, currency, active) | P0 | |
| SVC-2 | Registration for members/guests; if a fee applies, show payment instructions and collect reference | P0 | Registration `payment_status`: `pending/paid/failed/refunded` |
| SVC-3 | **Payment proof submission** (reference and/or image) by registrant | P1 | Notification to admin (NTF-1) |
| SVC-4 | Admin confirm/reject payment; **receipt number** generated on confirm; email receipt | P0 | Unique receipt number; audit log; resend receipt |
| SVC-5 | Registrations list with filters + CSV export | P0 | |
| SVC-6 | Member "My registrations" & "pending payments" | P1 | |
| SVC-7 | ➕ Class cohort support (e.g. Confirmation class schedule: Saturdays 3 PM, contact person) | P1 | Service has schedule text + contact person |

## FIN — Giving, tithes & offerings (Phase 6) — *highest-sensitivity module*

### Types & methods [CONFIRMED from legacy]
- **Giving types:** Tithe, Offering, Donation, Special Offering. ➕ Add *Harvest* and fund/purpose designations (Building fund, etc.) — **Q-09**.
- **Methods:** Cash, Mobile Money (MTN/Airtel/FlexiPay ➕), Bank Transfer, Card, Cheque.
- **Currency:** UGX default; USD supported (Equity USD account).

### Requirements

| ID | Requirement | Pri | Acceptance |
|----|-------------|-----|-----------|
| FIN-1 | Public/member **giving form**: type, amount, currency, purpose/fund, method, reference, notes; guests give name + phone (email optional) | P0 | Server validates amount > 0 and sane max; shows the exact payment instructions for chosen method (from settings); submission creates `pending` giving |
| FIN-2 | **Never auto-complete.** Status flow: `pending → completed` or `failed`/`cancelled` after admin verification (Phase 6a manual). | P0 | Only Finance can confirm; `confirmed_by`, `confirmed_at` recorded |
| FIN-3 | **Admin verification workflow:** list pending, view details, match against bank/mobile-money statement, confirm or mark failed with reason | P0 | Bulk confirm optional; audit trail |
| FIN-4 | **Receipt generation:** unique, human-readable number (e.g. `RCT-2026-000045`), PDF + HTML email to giver; resend | P0 | Receipt shows church name, giver, amount, date, type, method, reference, receipt no., confirmer. Receipt never issued before confirmation |
| FIN-5 | ➕ **Record giving on behalf of someone** (cash/cheque in person; bulk entry of Sunday envelopes) | P0 | Finance/office can record `completed` gifts directly with `recorded_by`; dual-control above threshold (Q-10) |
| FIN-6 | Processing fee & net amount fields | P1 | Fee manual in 6a; automatic when a gateway is added |
| FIN-7 | Member giving history with yearly totals (tithe/offering/donation) and downloadable annual statement | P0 | Visible only to that member (account) and finance roles |
| FIN-8 | Admin dashboard summary: this month's total, by type, by method, pending count, comparison vs last month | P0 | Matches transaction data (unit-tested aggregates) |
| FIN-9 | **CSV export** for reporting with date/type/method/status filters | P0 | Excludes cancelled by default; export is audited |
| FIN-10 | Giving reports (monthly/yearly; by fund; top-line only for non-finance leaders) | P1 | |
| FIN-11 | Giving QR code → pre-filled giving page | P1 | QR-3 |
| FIN-12 | **Gateway integration** (MTN MoMo / Airtel / Pesapal / Flutterwave or similar) with webhook-verified automatic confirmation | P2 | Phase 6b; separate decision **Q-08** |
| FIN-13 | Duplicate-reference detection (same transaction reference can't be confirmed twice) | P0 | Unique index on provider+reference where confirmed |
| FIN-14 | Giving privacy: individual giving is confidential — leaders and other staff see totals only | P0 | Policy tests |

## GRP — Groups, zones & ministries (Phase 7)

| ID | Requirement | Pri | Acceptance |
|----|-------------|-----|-----------|
| GRP-1 | Admin CRUD for cell groups/zones (name, description, meeting day, location, image, `is_active`, sort order, category) | P0 | |
| GRP-2 | Member **join request** → `pending`; leader/admin approves or rejects; `approved_by/at` recorded | P0 | Legacy pivot statuses: pending / approved / rejected |
| GRP-3 | Member list per group with approval status; add/remove member | P0 | |
| GRP-4 | Ministries (28) as joinable fellowships vs appointment-only offices | P1 | `ministries.type` |
| GRP-5 | Group leaders (scoped permissions) | P1 | See `05` |
| GRP-6 | Group export (CSV) | P2 | |
| GRP-7 | ➕ Zone-based event planning (Harvest schedule by zone) | P2 | Events can target zones |

## ADM — Admin dashboard (Phase 4 first version → Phase 7 complete)

| ID | Requirement | Pri | Acceptance |
|----|-------------|-----|-----------|
| ADM-1 | Real-time (on load + refresh) stat cards | P0 | Members, new this month, pending approvals, upcoming events, registrations, giving this month (finance only) |
| ADM-2 | Interactive charts (bar, pie/doughnut, line) via shadcn charts | P1 | Members by cell; registrations by month; giving by type |
| ADM-3 | Monthly registration trend | P1 | Last 12 months |
| ADM-4 | Service and event registration tracking | P1 | |
| ADM-5 | Recent activity feed | P1 | From audit/notifications |
| ADM-6 | **Global search** (members, events, services, givings by permission) | P1 | Debounced; permission-aware |
| ADM-7 | Cached aggregates for speed | P1 | ≤ 1s dashboard load with 5k members |

## NTF — Notifications (Phases 2, 3 and 5)

| ID | Requirement | Pri | Acceptance |
|----|-------------|-----|-----------|
| NTF-1 | Database notifications to relevant staff for: new member registration; giving submission; service registration; payment proof submission; group join request (➕ prayer request, contact message) | P0 | Routed by permission (e.g. giving → Finance only) |
| NTF-2 | Unread count badge (poll or SSE every 30–60s) | P0 | Lightweight endpoint |
| NTF-3 | Notification list: mark read, mark all read, delete, bulk delete; detail links to the record | P0 | |
| NTF-4 | ➕ Email digest option for staff | P2 | |
| NTF-5 | ➕ Member-facing notifications (registration confirmed, payment confirmed) via email/SMS | P1 | |

## QR — QR codes (Phase 5)

| ID | Requirement | Pri | Acceptance |
|----|-------------|-----|-----------|
| QR-1 | Generate QR for **event registration** | P0 | Encodes absolute HTTPS URL; downloadable PNG (and SVG ➕) |
| QR-2 | **Member registration** QR | P0 | Printable poster layout with church logo + short URL (e.g. `/join`) |
| QR-3 | **Giving/donation** QR | P1 | |
| QR-4 | **Custom URL** QR | P1 | Validate URL scheme (https only) |
| QR-5 | Short, stable public URLs (`/join`, `/give`, `/e/{slug}`) so printed QR codes never break | P0 | Redirects maintained if slugs change |
| QR-6 | Generated files cleaned up; no unauthenticated listing of files | P0 | Fixes a legacy weakness (see `10`) |

## NWS — Newsletter (Phases 2 and 7)

| ID | Requirement | Pri | Acceptance |
|----|-------------|-----|-----------|
| NWS-1 | Subscribe via footer/registration/profile; sync to MailerLite group with `member_status` custom field | P0 | Retries + logging; failures never block registration |
| NWS-2 | Unsubscribe page (confirm → unsubscribe) | P0 | One click from email link |
| NWS-3 | Admin subscribers list, add, remove, export | P1 | |
| NWS-4 | Member toggle in profile | P1 | |
| NWS-5 | Track `newsletter_subscribed(_at)` on member | P1 | |

## SET — Settings (Phase 3)

| ID | Requirement | Pri |
|----|-------------|-----|
| SET-1 | Editable giving accounts/codes (label, provider, code/account no., account name, purpose, currency, visible flag) | P0 |
| SET-2 | Church info, hours, contacts, socials, hero copy, announcement banner | P0 |
| SET-3 | Users & roles management (super admin) | P0 |
| SET-4 | Audit log viewer | P1 |

---

## NFR — Non-functional requirements

| ID | Requirement |
|----|-------------|
| NFR-1 | **Security:** OWASP Top 10 hygiene; CSRF, XSS escaping, SQL via ORM, password hashing, rate-limits on login/forms, secure headers, file-upload validation, secrets in env (see `06`). |
| NFR-2 | **Privacy:** consent capture; data minimisation; role-based visibility; export/delete-on-request procedure; retention policy (Q-11). |
| NFR-3 | **Performance:** per `03` §8; DB indexes on filter columns; pagination everywhere; cached public pages/queries. |
| NFR-4 | **Reliability:** daily automated DB backups with tested restore; uptime monitoring; error tracking. |
| NFR-5 | **Accessibility:** WCAG 2.2 AA. |
| NFR-6 | **Browser support:** last 2 versions of Chrome, Safari, Firefox, Edge; Android Chrome; low-end Android (Go) devices; progressive enhancement (forms work without JS where feasible). |
| NFR-7 | **Maintainability:** tests for money, status transitions, permissions; CI on PRs; docs kept in sync. |
| NFR-8 | **Auditability:** all privileged actions logged. |
| NFR-9 | **Localisation-ready:** all UI strings via translation files; dates/currency via helpers. |
| NFR-10 | **Data portability:** CSV/Excel export for members, registrations, givings (permission-gated). |
| NFR-11 | **Offline tolerance:** forms keep entered data on connection errors; show retry. |

## Out of scope reminder
Automated payments (until Phase 6b), native apps, accounting ledger, multi-parish.
