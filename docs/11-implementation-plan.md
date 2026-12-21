# 11 — Implementation Plan & Roadmap (end to end)

Stack: Next.js (website + member area) · React (admin) · NestJS (API) · PostgreSQL + Prisma · shadcn/ui · TypeScript monorepo (`06`).
**Order: frontend website first (Phase 1), then backend foundation, admin, and feature modules.** Each task is sized for one agent session (≈ one PR). IDs: `P{phase}-{nn}`. Finish each task's Definition of Done (`AGENTS.md` §2).

## 1. Phase overview

| Phase | Name | Delivers | Indicative duration* |
|-------|------|----------|---------------------|
| 0 | Foundation | Monorepo, tooling, CI, design tokens, content & asset pack | 1 wk |
| **1** | **Public website (frontend)** | Full redesigned site in Next.js + shadcn on a typed content layer; forms in demo mode; staging review | 3–4 wks |
| 2 | Backend foundation + content API | NestJS, Prisma schema v1, auth, RBAC, audit, media, content & public endpoints, contact/prayer/newsletter; **website switched from JSON to API** | 3 wks |
| 3 | Admin dashboard + CMS | React admin shell, data-table kit, settings, CMS screens, inbox, users/roles | 3 wks |
| 4 | Members (core) | Real member registration, admin member management, import/export, member accounts, dashboard v1 | 3 wks |
| 5 | Events, services & QR | Event/service registration, payment proof & receipts, notifications, QR | 3 wks |
| 6 | Giving | Giving form, verification, receipts, statements, finance reports (6a manual); gateway (6b, post-launch) | 3 wks (+TBD) |
| 7 | Groups, ministries & analytics | Approval workflows, leaders, dashboard charts, global search, subscribers | 2–3 wks |
| 8 | Hardening & launch | Security/perf/a11y audits, backups, data migration, training, go-live | 2–3 wks |

\*Small team + AI agents; re-estimate after Phase 0/1. Phases 3 and 4 can overlap once Phase 2 is done. Total ≈ 5–6 months to full launch; **a useful public launch (Phases 0–3) ≈ 2.5 months**.

### Release strategy (ship value early)
- **Release A (after Phase 2–3):** new website live on the real domain, church staff manage content in the admin; the old site retires. Registration form is live in "register interest" mode only if Phase 4 is not ready (optional).
- **Release B (after Phase 4):** online + QR member registration replaces paper (run paper in parallel for a trial period).
- **Release C (after Phase 5):** events/class registrations + notifications + QR posters.
- **Release D (after Phase 6a):** giving tracking + receipts.
- **Release E (after Phase 7–8):** full dashboard, groups; launch hardening complete.

## 2. How the pieces connect end to end

```
Phase 1  content/*.json ─► lib/content ─► Next.js pages   (+ forms → MSW demo)
Phase 2  Prisma+Nest ─► /public/* API ─► lib/content (CONTENT_SOURCE=api)  + revalidate webhook
Phase 3  Admin SPA ─► /admin/* API ─► DB ─► revalidate ─► website updates itself
Phase 4  /join form ─► /public/members/register ─► Member + Notification ─► Admin members
Phase 5  event/service forms ─► registrations ─► notifications ─► receipts/QR
Phase 6  /give ─► Giving(PENDING) ─► Treasurer confirms ─► receipt PDF + email ─► member statement
```

## 3. Cross-cutting working agreements
1. **Contract first:** Zod schemas in `packages/shared` are the source of truth; API DTOs and OpenAPI derive from them; the frontend uses the generated client.
2. **Vertical slices:** schema → API → admin UI → public UI → tests, one capability at a time (from Phase 2 on).
3. **Every PR:** lint, typecheck, tests, preview/staging deploy, docs updated (`04` status, `07`, `08`, `12`).
4. **Feature flags** (`online_giving`, `sms`, `gateway`, `member_accounts`) so incomplete modules can ship dark.
5. **Church review gates** at the end of Phases 1, 3, 4, 6 with real staff on staging.

---

## Phase 0 — Foundation

**Goal:** a running, tested, deployable skeleton and all content/design inputs ready.

| ID | Task | Output |
|----|------|--------|
| P0-01 | Get answers to blocking questions Q-02, Q-03, Q-13, Q-20 (`12`); record decisions | Updated `12` |
| P0-02 | Scaffold monorepo: pnpm + Turborepo; `apps/web` (Next.js), `apps/admin` (Vite React), `apps/api` (NestJS), `packages/{db,shared,ui,api-client,config}`; TS strict; ESLint/Prettier/Husky; `docker-compose.yml` (Postgres, Mailpit, MinIO); `.env.example` | `pnpm dev` runs all apps |
| P0-03 | **Crawl the live site** → `content/` JSON/MD + download all images to `assets` + `assets/manifest.json` (alt text, usage) + old→new URL redirect map (`02` §2, §11) | Content & asset pack |
| P0-04 | Extract brand colours from logo; finalise tokens (`03`); init shadcn in `packages/ui` with theme; fonts via `next/font` | Themed component kit |
| P0-05 | `packages/shared`: Zod schemas for content types, enums, permission keys (`05`), `Money`/`Phone`/`Slug`/`formatDate` utils + unit tests | Shared package |
| P0-06 | CI (GitHub Actions): install, lint, typecheck, test, build, Lighthouse CI on web; staging deploy pipeline stub | Green pipeline |
| P0-07 | Dev-only styleguide route showing all tokens + core components | `/styleguide` |

**Exit:** `pnpm i && pnpm dev` works for a new developer; CI green; content pack complete or gaps flagged `[CONTENT NEEDED]`.

## Phase 1 — Public website (frontend) ⭐ start here

**Goal:** the complete redesigned church website, fast and SEO-ready, running on the JSON content layer, deployed to staging. Detailed build specs in `13`.

| ID | Task | Reqs |
|----|------|------|
| P1-01 | App shell: root layout, `SiteHeader` (menu per `03` §5.0, **Register**, **Give**), mobile `sheet` menu, `SiteFooter`, skip link, toasts, error/not-found/loading | WEB-3 |
| P1-02 | Content data layer (`lib/content`) + Zod-validated JSON loaders + `CONTENT_SOURCE` flag | `13` §1 |
| P1-03 | **Home** page — all sections, empty states | WEB-1, WEB-4 |
| P1-04 | Plan Your Visit, About (with history), Team, Classes & Requests (info only) | WEB-1, WEB-11, WEB-12 |
| P1-05 | Programme and Announcements pages | WEB-5 |
| P1-06 | Ministries index (category filter) + detail template (28 pages) | WEB-6 |
| P1-07 | Sacraments index + detail | WEB-7 |
| P1-08 | Sermons archive (+ YouTube facade, Watch live) | WEB-8 |
| P1-09 | News list + article page (Markdown rendering) | WEB-9 |
| P1-10 | Events list + detail (read-only + registration island UI) | EVT-4 (read) |
| P1-11 | Gallery + lightbox | WEB-10 |
| P1-12 | Giving info page with copy buttons (mobile money + bank accounts) | WEB-17 |
| P1-13 | Forms UI: Contact, Prayer request, Newsletter (RHF + Zod + shadcn; states; honeypot; MSW demo) | WEB-13/14/15 |
| P1-14 | **Member registration UI** (`/join`, multi-step, validation, draft persistence, MSW demo) | MEM-1 (UI) |
| P1-15 | SEO: metadata, JSON-LD, sitemap/robots, redirects (`03` §5.0), OG images, privacy/terms | WEB-16/18 |
| P1-16 | Performance + accessibility pass (Lighthouse CI budgets, axe, keyboard tests, real-device QA) | WEB-2 |
| P1-17 | Staging deployment + **church review round** (collect feedback, fix) | – |

**Exit criteria:** every live-site page has a redesigned equivalent with real content; Lighthouse mobile ≥ 85/95/95/95; passes keyboard & axe checks; staging reviewed and signed off by the church; public contract (`13` §10) frozen.

## Phase 2 — Backend foundation + content API

**Goal:** NestJS + Postgres running; website reads real data; contact/prayer/newsletter are real.

| ID | Task | Reqs |
|----|------|------|
| P2-01 | NestJS scaffold: typed config, Prisma module, pino logging, global Zod pipe, error filter, throttler, Helmet, Swagger, health endpoint, pg-boss | – |
| P2-02 | **Prisma schema v1** from `reference/schema.prisma` (resolve Q-04 first), clean initial migration, raw-SQL partial indexes, soft-delete extension, **seed** from `content/` + roles/ministries/cell groups/programme/giving accounts/settings | `07` |
| P2-03 | Auth module: login (email/phone), argon2, access + rotating refresh cookies, logout, forgot/reset password, throttling/lockout | AUTH-1 |
| P2-04 | RBAC: permission keys, `PermissionsGuard`, `@RequirePermissions`, scoping helpers, role seeding, **permission matrix tests** | AUTH-3, `05` |
| P2-05 | Audit module (interceptor + service) and Notification module (create/list/read/delete, per-permission routing) | NFR-8, NTF-1/2/3 |
| P2-06 | Storage + Media module: S3 client, upload validation, `sharp` variants, `MediaAsset`, signed URLs | CMS-5 |
| P2-07 | Content modules (admin CRUD + public read): posts, sermons, programme, team, ministries, sacraments, faqs, gallery, pages, settings, giving-accounts | CMS-1…6 |
| P2-08 | Public read endpoints (`/public/*`) + caching headers + **on-demand revalidation** hook to Next (`/api/revalidate`) | – |
| P2-09 | Mail module (React Email templates, provider adapter, queue) + Inbox (contact, prayer) + **Newsletter** (MailerLite job, token unsubscribe) | WEB-13/14/15, NWS-1/2 |
| P2-10 | Generate OpenAPI → `packages/api-client`; convert MSW handlers into **contract tests** against the API | `13` §10 |
| P2-11 | Switch website to `CONTENT_SOURCE=api` on staging; remove stubs; verify SEO unchanged | – |

**Exit:** API integration tests green on CI (Postgres service); website on staging renders from the API; contact/prayer/newsletter persist and notify; permission tests cover every endpoint.

## Phase 3 — Admin dashboard + CMS

**Goal:** church staff manage all website content without a developer. **→ Release A.**

| ID | Task | Reqs |
|----|------|------|
| P3-01 | Admin shell: Vite + Router + TanStack Query, auth flow, shadcn `sidebar`/topbar, `<Can>`, error boundaries, theme | AUTH-1/3 |
| P3-02 | Reusable kit: **DataTable** (server paging/sort/filter/bulk/export), **EntityForm**, ConfirmDialog, Tiptap editor + image uploader, status badges | – |
| P3-03 | Settings screens: church info, hours, socials, **giving accounts**, hero/announcement banner | SET-1/2 |
| P3-04 | Posts CRUD (draft/schedule/publish) | CMS-1 |
| P3-05 | Sermons CRUD (YouTube thumbnail helper) | CMS-2 |
| P3-06 | Programme/timetable + announcements CRUD | CMS-3 |
| P3-07 | Team, ministries, sacraments, FAQs, gallery, pages CRUD | CMS-4 |
| P3-08 | Inbox UI: contact messages + prayer requests (restricted) | WEB-13/14 |
| P3-09 | Users & roles UI, audit-log viewer, own profile/password | SET-3/4 |
| P3-10 | Notifications bell + centre (unread count polling, bulk ops) | NTF-2/3 |
| P3-11 | Staff training pass + church review; **go-live of new website** (DNS, redirects, email DNS) | – |

**Exit:** editor can publish news/sermons/events-announcements and edit programme end-to-end; changes appear on the site within a minute (revalidation); permission-gated UI; audit log shows edits.

## Phase 4 — Members (core)

**Goal:** replace paper registration. **→ Release B.**

| ID | Task | Reqs |
|----|------|------|
| P4-01 | Members API: create/list/filter/get/update/status/soft-delete, member-number counter, duplicate detection (phone/email), consent capture, audit | MEM-1/3/5 |
| P4-02 | **Wire `/join`** to `POST /public/members/register` (remove MSW), idempotency, profile-image upload, newsletter opt-in sync, admin notification, confirmation | MEM-1, NWS-1 |
| P4-03 | Admin members list/detail/edit (filters: cell, group, ministry, gender, age band, status, joined) | MEM-4 |
| P4-04 | Office-assisted registration (fast form, save & add another) | MEM-2 |
| P4-05 | **CSV import** of digitised paper records (dry-run report, dedupe) + export (permissioned, audited) | MEM-2, NFR-10 |
| P4-06 | Member accounts: claim-record flow (OTP to phone/email), `/account` dashboard & profile edit | AUTH-2, MEM-3 |
| P4-07 | Dashboard v1: member stat cards, new members trend, pending approvals | ADM-1/3, MEM-7 |
| P4-08 | Pilot: register real members at church with QR poster; run alongside paper; collect feedback | – |

**Exit:** a member can register on a phone in < 3 minutes; office can register/import; duplicates handled; admin sees members and stats; consent stored; church signs off.

## Phase 5 — Events, services & QR

**→ Release C.**

| ID | Task | Reqs |
|----|------|------|
| P5-01 | Events admin: CRUD, pin/active/expiry, bulk actions; public event detail + registration (members & guests, capacity, duplicates) + export | EVT-1…5 |
| P5-02 | Services admin + public registration (free/paid), payment proof upload (private storage) | SVC-1/2/3 |
| P5-03 | Payment confirm/reject, receipt numbers (counter), PDF receipt + email, resend | SVC-4 |
| P5-04 | Registrations lists + CSV export; member "My registrations" | SVC-5/6 |
| P5-05 | Notifications for registrations/payments; member-facing confirmation emails | NTF-1, NTF-5 |
| P5-06 | **QR module**: member/event/giving/custom; PNG + SVG + printable poster; short URLs (`/join`, `/give`, `/e/:slug`) | QR-1…6 |
| P5-07 | Pilot with real cases: **Confirmation class** registration and **Medical Camp** | – |

## Phase 6 — Giving

**6a → Release D (manual verification). 6b = gateway, after launch (Q-08).**

| ID | Task | Reqs |
|----|------|------|
| P6-01 | Giving module: schema finalisation (funds, accounts), enums, `Money` usage, partial unique index, status machine + unit tests | FIN-2/6/13 |
| P6-02 | Public/member **giving form** (type, amount, fund, method-specific instructions from settings, reference) + idempotent API | FIN-1 |
| P6-03 | Admin verification: pending queue, detail, confirm/fail with reason, separation-of-duties rule, audit | FIN-2/3 |
| P6-04 | Record on behalf (cash/cheque, batch Sunday entry) | FIN-5 |
| P6-05 | Receipts: numbering (counter), PDF, email, resend; receipt never before confirmation | FIN-4 |
| P6-06 | Member giving history, yearly totals, annual statement PDF | FIN-7 |
| P6-07 | Finance dashboard summary, reports, CSV export (audited) | FIN-8/9/10 |
| P6-08 | **Authorization & privacy tests** (only finance sees individual gifts; leaders totals only) | FIN-14 |
| P6-09 | Giving QR + `/give` short URL | FIN-11 |
| P6-10 | *(6b)* Gateway integration with signed webhooks, reconciliation | FIN-12 |

## Phase 7 — Groups, ministries & analytics

| ID | Task | Reqs |
|----|------|------|
| P7-01 | Cell groups: admin CRUD, join requests, approve/reject, member lists, export | GRP-1/2/3/6 |
| P7-02 | Ministries joinable flow + leaders with scoped permissions | GRP-4/5 |
| P7-03 | Dashboard charts (cell doughnut, registrations bar, giving pie/line) + aggregate caching | ADM-2/4/7 |
| P7-04 | Global search (members, events, services, givings by permission) | ADM-6 |
| P7-05 | Subscribers admin + export; MailerLite sync health view | NWS-3/4 |
| P7-06 | Member notifications via email (+ SMS provider spike, Q-14) | NTF-5 |
| P7-07 | Zone-targeted events (Harvest schedule) | GRP-7 |

## Phase 8 — Hardening & launch

| ID | Task |
|----|------|
| P8-01 | Security review (OWASP checklist, headers/CSP, rate limits, upload tests, authz test sweep, `pnpm audit`) |
| P8-02 | Backups + **restore drill**; monitoring (Sentry, uptime, job queue health); runbook |
| P8-03 | Performance & accessibility audit of all key pages; load test registration/giving endpoints |
| P8-04 | Data protection: privacy policy review, consent text, export/delete-on-request procedure (Q-11) |
| P8-05 | Staff 2FA (optional), dark mode for admin (optional) |
| P8-06 | Final data migration & verification with the office; dedupe |
| P8-07 | Training guides/videos for office, finance, editors; paper-to-digital transition plan |
| P8-08 | Go-live checklist, DNS/redirects/email DNS, old site read-only 30 days |
| P8-09 | Review at 30/90 days vs goals G1–G6 (`01`) |

---

## 4. Suggested first sprint (2 weeks)
1. P0-01 send open questions to the church (`12`).
2. P0-02 scaffold + P0-06 CI.
3. P0-03 crawl & asset pack in parallel with P0-04 tokens/shadcn + P0-05 shared package.
4. P1-01 layout → P1-02 data layer → P1-03 Home on staging for an early look.

## 5. Agent workflow per task
1. Read `AGENTS.md`, the task's requirement IDs in `04`, relevant guide (`13` for web, `06` for API).
2. Branch `feat/P{n}-{nn}-short-name`; implement the smallest vertical slice.
3. Add/adjust Zod schemas first (contract), then API, then UI.
4. Tests (unit + integration/E2E as applicable); run `pnpm lint typecheck test`.
5. Update docs (`04` status, `07`, `08`, `12`); open PR with summary: what changed, how to test, open questions.

## 6. Risks & mitigations
| Risk | Mitigation |
|------|-----------|
| Office finds the fields do not match its paper form | Show the office the registration screen early (P1-14) |
| Harvest zones differ from the four cells | Confirm with the office before P7-07 (Q-03) |
| Frontend/backend drift | Shared Zod contract, generated client, MSW→contract tests |
| Two apps + API = more moving parts | Monorepo, one command dev, shared packages, CI; keep admin simple (SPA) |
| Low adoption by older members | Office-assisted registration, QR posters, run paper in parallel, plain language |
| Finance trust/accuracy | Manual verification, audit log, separation of duties, exports for reconciliation |
| Stale/incomplete content | `[CONTENT NEEDED]` flags; content owner in Communication & Publicity |
| Email deliverability | Transactional provider + SPF/DKIM/DMARC; show receipts in-app too |
| Data protection non-compliance | Consent capture, privacy policy, legal review (Q-11) |
| Hosting/connectivity outages | Backups, monitoring, simple deploy, status contact |
| Scope creep | PRD priorities; decision log (`12`) |
