# 08 — Routes & Sitemap [PROPOSED]

Keep old public URLs where possible (`02` §2) and 301 any that change.

## 1. Website pages (Next.js, `apps/web`)

Menu structure is defined in `03` §5.0.

`/` · `/visit` · `/contact-us` · `/program` · `/sermons` · `/sacraments` · `/sacraments/{slug}` · `/ministries` · `/ministries/{slug}` · `/events` · `/events/{slug}` · `/services` · `/services/{slug}` · `/about-us` · `/team` · `/gallery` · `/blog` · `/blog/{slug}` · `/announcements` · `/giving` (ways to give) · `/give` (online form, Phase 6) · `/join` (registration, stable QR target) · `/e/{slug}` (event short link) · `/unsubscribe/{token}` · `/privacy` · `/terms` · `/sitemap.xml` · `/robots.txt`

301 redirects: `/church-location` and `/faqs` → `/visit`; `/history` → `/about-us`.

Member area (signed in): `/account`, `/account/profile`, `/account/registrations`, `/account/giving`, `/account/groups`. Auth: `/login`, `/forgot-password`, `/reset-password`, `/claim` (link account to member record). No public staff signup.

## 2. Admin screens (React SPA, `apps/admin`)

Dashboard, Members, Groups, Ministries, Events, Services, Givings, Content (posts, sermons, programme, team, sacraments, FAQs, gallery, pages), Inbox, Subscribers, QR codes, Notifications, Settings, Users & roles, Audit log, Profile.

## 3. API (NestJS, prefix `/api/v1`)

### Public
| Method | Path |
|--------|------|
| GET | `/public/{settings,programme,announcements,ministries,sacraments,team,faqs,sermons,posts,events,gallery,pages,giving-accounts,services,cell-groups}` (+ `/{slug}` for detail) |
| POST | `/public/contact`, `/public/prayer-requests`, `/public/newsletter/subscribe`, `/public/newsletter/unsubscribe` |
| POST | `/public/members/register` |
| POST | `/public/events/{slug}/register`, `/public/services/{slug}/register` |
| POST | `/public/service-registrations/{token}/payment-proof` |
| POST | `/public/givings` |

### Auth and member
`POST /auth/{login,refresh,logout,forgot-password,reset-password,claim}` · `GET /auth/me` · `GET|PATCH /account/profile` · `GET /account/{registrations,giving,groups}` · `GET /account/giving/{id}/receipt` · `POST /account/groups/{id}/join`

### Admin (under `/admin`)
| Resource | Actions | Permission |
|----------|---------|-----------|
| `dashboard`, `search` | read | `dashboard.view` |
| `members` | CRUD, status, import, export | `members.*` |
| `groups`, `ministries` | CRUD, members, approve, reject, export | `groups.*`, `ministries.*` |
| `events` | CRUD, pin, active, expiry, bulk, registrations, export | `events.*` |
| `services`, `service-registrations` | CRUD, confirm/reject payment, resend receipt, export | `services.*` |
| `givings`, `giving-funds`, `giving-accounts` | list, record, confirm, fail, receipt, reports, export | `giving.*` |
| `posts`, `sermons`, `programme`, `team`, `sacraments`, `faqs`, `gallery`, `pages`, `media` | CRUD | `content.*` |
| `contact-messages`, `prayer-requests` | read, update | `inbox.*` |
| `subscribers` | list, add, remove, export | `subscribers.*` |
| `qr-codes` | generate, list, download | `qr.*` |
| `notifications` | unread count, list, read, read all, delete, bulk delete | own |
| `settings`, `users`, `roles`, `audit-logs` | manage | `settings.*`, `users.*`, `audit.view` |

## 4. Rules
- No endpoint returns member or giving data without authentication and permission.
- Public POSTs are rate-limited; registration and giving accept an `Idempotency-Key`.
- Public URLs use slugs or unguessable tokens. Destructive actions need UI confirmation and are audited.
