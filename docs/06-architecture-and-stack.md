# 06 — Architecture & Tech Stack

> Stack confirmed by the project owner (D-01). Library picks marked [PROPOSED] may change; record changes in `12`.

## 1. Stack

| Layer | Choice |
|-------|--------|
| Language | TypeScript (strict) everywhere |
| Monorepo | pnpm + Turborepo [PROPOSED] |
| Public website + member area | **Next.js** (App Router, Server Components) for SEO |
| Admin dashboard | **React** (Vite SPA), React Router, TanStack Query/Table |
| UI | **shadcn/ui** + Tailwind 4, shared in `packages/ui`; shadcn charts (Recharts) for bar/pie/doughnut/line [PROPOSED] |
| Backend | **NestJS** REST API, the only app that touches the database |
| Database / ORM | **PostgreSQL** + **Prisma** (`07`, `reference/schema.prisma`) |
| Validation | Zod schemas in `packages/shared`, used by API and both frontends |
| Auth | argon2; short-lived access token + rotating refresh token in httpOnly cookies |
| Jobs | pg-boss (Postgres-backed, no Redis) |
| File storage | **Supabase Storage** (S3-compatible client); MinIO in local dev |
| Images / QR / PDF | `sharp` · `qrcode` (PNG + SVG) · `@react-pdf/renderer` [PROPOSED] |
| Email / newsletter | React Email + provider adapter · MailerLite |
| Testing | Vitest (web, admin, shared), Jest + Supertest (API), Playwright, MSW |
| Monitoring | pino logs, Sentry, uptime checks |

## 2. Architecture

```
Visitors / members ─► Next.js (apps/web) ──┐
Staff ──────────────► React SPA (apps/admin)─┼─► NestJS (apps/api) ─► PostgreSQL (Prisma)
                                             │        ├─► Supabase Storage
                                             │        ├─► MailerLite, email provider
                                             │        └─► pg-boss jobs
```
In Phase 1 the website reads `content/*.json` through `lib/content` and needs no backend (`13` §1).

## 3. Structure

```
apps/{web,admin,api}
packages/db          # prisma/schema.prisma, migrations, seed, generated client
packages/shared      # Zod schemas, enums, permission keys, Money/Phone/Slug/date utils
packages/ui          # shadcn components + tokens
packages/api-client  # generated from OpenAPI
packages/config      # tsconfig, eslint, prettier
content/  docs/
```

## 4. Conventions

- **API:** one NestJS module per domain; thin controllers, logic in services; prefix `/api/v1`; `/public/*` and `/admin/*` separated; OpenAPI generated.
- **Contract first:** Zod schema → API DTO → OpenAPI → client.
- **Authorization:** default deny; `PermissionsGuard` + `@RequirePermissions()`; leader scoping in queries (`05`).
- **Money:** `Decimal(14,2)` + currency, serialised as strings; never floats.
- **Dates:** store UTC, display `Africa/Kampala`.
- **Audit:** privileged writes add an `AuditLog` row in the same transaction.
- **Caching:** public pages use tagged revalidation; the API calls `/api/revalidate` on the website after content changes.
- **Feature flags:** `online_giving`, `sms`, `gateway`, `member_accounts`.

## 5. Security and privacy

1. Cookies `Secure`, `HttpOnly`, `SameSite=Lax`; CSRF protection (origin check + `X-Requested-With`); CORS limited to our origins.
2. Rate limiting (`@nestjs/throttler`), login lockout, honeypot and optional Turnstile on public forms.
3. Validate every input with Zod; sanitise rich text before rendering.
4. Uploads: check MIME and size, random names, re-encode to strip EXIF/GPS. Payment proofs, receipts and exports go in a private bucket with signed URLs.
5. Helmet, HSTS, CSP (allow YouTube and Maps).
6. Secrets in env only; the Supabase service key stays on the API.
7. Never handle card numbers or mobile-money PINs.
8. Uganda Data Protection and Privacy Act 2019: versioned consent, privacy policy, export/delete procedure (Q-11).
9. Nightly backups with restore drills; `pnpm audit` in CI.

## 6. Environments and hosting (Q-13)

Local: `docker-compose` (Postgres, Mailpit, MinIO). Staging: password-protected, fake data. Production: HTTPS on `stjohnschurchentebbe.com`. Hosting [PROPOSED]: one VPS running the three apps and Postgres behind a reverse proxy. CI: GitHub Actions (lint, typecheck, test, build, Lighthouse).

## 7. Environment variables (all in `.env.example`)

```
DATABASE_URL=
WEB_URL= ADMIN_URL= API_URL= API_INTERNAL_URL=
CONTENT_SOURCE=json
REVALIDATE_SECRET=
JWT_ACCESS_SECRET= JWT_REFRESH_SECRET=
S3_ENDPOINT= S3_REGION= S3_ACCESS_KEY_ID= S3_SECRET_ACCESS_KEY= S3_BUCKET_PUBLIC= S3_BUCKET_PRIVATE= S3_PUBLIC_URL=
MAIL_API_KEY= MAIL_FROM=
MAILERLITE_API_KEY= MAILERLITE_GROUP_ID=
TURNSTILE_SITE_KEY= TURNSTILE_SECRET_KEY=
SENTRY_DSN=
# Later
SMS_PROVIDER= SMS_API_KEY= PAYMENT_GATEWAY= PAYMENT_SECRET_KEY= PAYMENT_WEBHOOK_SECRET=
```
