# 13 — Frontend Implementation Guide (Website first)

Phase 1 builds the **public website** in Next.js + shadcn/ui **before the backend exists**. This guide tells agents exactly how, so the backend can be plugged in later with no page rewrites. Read with `02` (content), `03` (design), `04` (WEB-*, MEM-1), `06` (stack), `08` (routes).

## 1. Approach: build against a content data layer, not against a backend

```
Pages / components  ──►  lib/content (typed functions)  ──►  Phase 1: content/*.json
                                                          └►  Phase 2: NestJS /public/* endpoints
```

- Every page gets its data **only** from functions in `apps/web/src/lib/content/` (e.g. `getMinistries()`, `getMinistryBySlug(slug)`, `getProgramme()`, `getLatestSermons(n)`, `getUpcomingEvents(n)`, `getSettings()`).
- Return types are the **Zod-inferred types in `packages/shared`** (the same types the API will use). Never import raw JSON in a component.
- Phase 1 implementation: read from `/content/*.json` at build time (`fs`), validated by Zod at load (build fails on bad content).
- Phase 2 implementation: same function signatures, now `fetch(`${API_INTERNAL_URL}/api/v1/public/...`, { next: { tags, revalidate } })`. **Pages do not change.** Switch by env flag `CONTENT_SOURCE=json|api`.
- Forms (contact, prayer, newsletter, registration, event registration) post to `/api/v1/public/*`. In Phase 1 these are served by **MSW** (dev/test) or Next route-handler stubs on staging that accept the submission and return success (store nothing, or log to a temp table) — clearly labelled "demo mode" on staging so no one believes data is saved. Real persistence arrives in Phase 2 (contact/prayer/newsletter) and Phase 4 (registration).

## 2. `apps/web` structure

```
apps/web/src/
  app/                    # routes per 08 (layout.tsx, page.tsx, loading/error/not-found)
  components/
    layout/               # SiteHeader, MobileNav, SiteFooter, SkipLink, Announcement banner
    sections/             # Hero, ServiceTimes, VicarMessage, WhatsOn, SermonHighlights, MinistriesTeaser, GiveBand, VisitUs, NewsletterBand, CtaBand
    cards/                # MinistryCard, SermonCard, PostCard, EventCard, TeamCard, SacramentCard
    forms/                # ContactForm, PrayerForm, NewsletterForm, MemberRegistrationForm (+steps), EventRegisterForm
    seo/                  # JsonLd helpers, Breadcrumbs
    ui/ → re-exports from @stjohns/ui (shadcn)
  lib/
    content/              # data layer (see §1)
    api/                  # fetch wrapper (errors, idempotency key, X-Requested-With)
    seo.ts                # metadata builders
    format.ts             # dates (Africa/Kampala), currency, phone
  mocks/                  # MSW handlers (dev/test) matching OpenAPI
  styles/                 # globals.css (imports packages/ui/tokens.css)
```

**Server Components by default.** Add `"use client"` only for interactive islands: mobile nav, forms, gallery lightbox, copy-to-clipboard buttons, YouTube facade, filter chips with client state, registration stepper.

## 3. shadcn/ui setup & mapping

- Install shadcn into **`packages/ui`** (Tailwind 4 + CSS variables), so web and admin share one component set and one theme. Theme = tokens in `03` §3 mapped to shadcn variables (`--primary`, `--accent`, `--background`, `--foreground`, `--muted`, `--border`, `--ring`, `--destructive`, radius).
- Components to add up front: `button`, `input`, `textarea`, `label`, `select`, `checkbox`, `radio-group`, `switch`, `form` (react-hook-form), `card`, `badge`, `separator`, `tabs`, `accordion`, `dialog`, `sheet` (mobile nav), `drawer`, `dropdown-menu`, `navigation-menu`, `breadcrumb`, `pagination`, `skeleton`, `sonner` (toasts), `alert`, `tooltip`, `popover`, `calendar`+`date-picker`, `command` (search), `scroll-area`, `aspect-ratio`, `carousel` (only if needed), `progress` (stepper), `avatar`.
- Later (admin): `table` + TanStack Table, `chart`, `sidebar`, `data-table` patterns, `alert-dialog`, `toggle-group`, `hover-card`.

| Design-system component (`03` §4) | Build with |
|----------------------------------|-----------|
| Site header + mobile drawer | `navigation-menu` (desktop), `sheet` (mobile), `button` (Give/Register) |
| Hero, section heading, CTA band | custom (Tailwind) — keep light, no carousel by default |
| Cards (ministry/sermon/news/event/team) | `card` + `aspect-ratio` + `next/image` + `badge` |
| Service-times table | semantic `<table>` styled with Tailwind; stacked on mobile |
| Filter chips (ministries/sermons) | `toggle-group` or links with query params (prefer links → crawlable/SSR) |
| FAQ | `accordion` |
| Gallery lightbox | `dialog` + keyboard nav; lazy images |
| Forms | `form`, `input`, `select`, `checkbox`, `radio-group`, `date-picker`, `sonner` |
| Registration stepper | `progress` + step components; state in react-hook-form |
| Copy-to-clipboard (merchant codes) | `button` + `sonner` + `aria-live` message |
| Empty states, skeletons | `skeleton`, custom `EmptyState` |

## 4. Page build specs (Phase 1)

Navigation, paths and redirects: `03` §5.0.

For each page: **data function → sections → SEO → done when**. All pages: breadcrumbs (where nested), `generateMetadata`, canonical, OG image, JSON-LD where listed, `loading.tsx` skeleton, a11y/axe pass.

| Page | Data | Sections / notes | JSON-LD |
|------|------|------------------|---------|
| **Home** | settings, programme (Sunday), announcements, events, sermons(1), ministries | Order per `03` §5.1: Welcome + ServiceTimes → ThisWeek → VicarMessage → LatestSermon → WaysToBelong → Give + Prayer → Location. Newsletter is in the footer. Hero image `priority`, ≤ 250 KB | `Church` / `Organization`, `WebSite` |
| **About** | pages('about'), pages('history') | Mission, vicar message, history timeline (`#history`), links to Team and Gallery; `[CONTENT NEEDED]` flags | – |
| **Team** | team | Grid; photo 1:1 | `Person` (optional) |
| **Programme** | programme, announcements | Day tabs/rows, Sunday services list incl. Lugbara, announcements list | `Event` for dated announcements |
| **Ministries** | ministries | Category chips via `?category=`; cards | – |
| **Ministry detail** | ministry | Tagline, description, leader, meeting info, "Join" CTA → `/join?ministry=slug` | – |
| **Sacraments** (+detail) | sacraments | 4 cards; detail: what/requirements/how/contact + CTA (Confirmation → class registration) | – |
| **Events** (+detail) | events | Upcoming/past; empty state; detail with register island + `.ics` (later) | `Event` |
| **Sermons** | sermons | Featured latest; grid; year/series filters; YouTube facade; "Watch live" | `VideoObject` |
| **News** (+article) | posts | Grid; article typography; share links | `Article` |
| **Gallery** | albums | Albums grid → lightbox; lazy | – |
| **Plan Your Visit** (`/visit`) | settings, programme, faqs | Service times, what to expect `[CONTENT NEEDED]`, directions, map facade, FAQs accordion | `Church` w/ geo, `FAQPage` |
| **Contact & Prayer** | settings | ContactForm + PrayerForm (`#prayer`), phones, email, hours | – |
| **Announcements** | announcements | Newest first; empty state | – |
| **Classes & Requests** | services | Info and how to apply; no online registration until Phase 5 | – |
| **Giving** | giving-accounts | Mobile-money cards (dial code + merchant code + copy), bank accounts (copy), "give in person" note; online form link flagged "coming soon" until Phase 6 | – |
| **Join (registration)** | cell groups | See §6 | – |
| **Privacy / Terms** | pages | Plain-language drafts flagged for legal review (Q-11) | – |
| **404 / error** | – | Warm, helpful, links to Home/Programme/Contact | – |

## 5. Content source files (`/content`, Phase 0–1)

```
content/
  settings.json            # church info, hours, contacts, socials, hero copy
  programme.json           # weekly items (02 §5)
  announcements.json       # dated announcements (02 §5)
  ministries.json          # 28 (02 §7), with category + slug + tagline (+ description when crawled)
  sacraments.json  team.json  faqs.json  pages/*.md  
  posts/*.md  sermons.json  gallery.json  giving-accounts.json  cell-groups.json
  assets/manifest.json     # oldUrl → new path, alt text, usage
```
Zod validates every file at build. Markdown bodies use front-matter. Images live in `apps/web/public/images/**` (optimised by `next/image`) in Phase 1; move to object storage in Phase 2 via the `MediaAsset` model.

## 6. Member registration UI (MEM-1) — build in Phase 1, wire in Phase 4

- Route `/join` (QR target; accepts `?ministry=` and `?source=qr`).
- **Steps (mobile)**: 1 *About you* (full name, date of birth, gender, marital status) → 2 *Contact* (phone, email, residential address) → 3 *Church life* (date joined, cell) → 4 *Finish* (photo, optional account and password, newsletter, consent) → Review → Submit. Desktop may show one page with sections. Fields are exactly those in `04` MEM-1. The password is never kept in the draft.
- Zod schema in `packages/shared` (`memberRegistrationSchema`) shared with the API; phone normalised to E.164 on blur; friendly errors; step-level validation; focus moves to first error.
- Draft kept in `sessionStorage` (never the consent flag; cleared on success) so a dropped connection doesn't lose input. Submit sends `Idempotency-Key`; on network failure show retry without losing data.
- Success screen: member number (when the API returns it), "what happens next", link to give/events; **no PII in the URL**.
- Honeypot field + Turnstile slot (disabled by default); never block on a failed analytics/third-party script.
- Phase 1 uses MSW to return a fake member number; clearly mark staging as demo.

## 7. SEO checklist (implement in Phase 1, verify at exit)

- Metadata via `generateMetadata`: unique `<title>` (`Page · St. John's Parish Church, Entebbe`), description (reuse live-site meta descriptions in `02`), canonical, `openGraph`, `twitter`, `robots` (member area `noindex`).
- `app/sitemap.ts` (all public routes, content slugs, `lastModified`), `app/robots.ts`.
- JSON-LD per §4 using a typed `<JsonLd>` component.
- Clean URLs identical to the old site where possible; **301 map** for changed URLs (`next.config` redirects, generated from `content/redirects.json`).
- Semantic HTML (one `h1`, ordered headings), descriptive link text, image `alt` from the manifest, `lang="en"`.
- Fast: see §8. Verify with Lighthouse CI + Search Console after launch; submit sitemap.

## 8. Performance & quality gates (CI)

- `next/font` self-hosted fonts (≤ 2 families), `next/image` with explicit sizes/`priority` only for the LCP image, `loading="lazy"` otherwise; AVIF/WebP.
- Server Components for all content; dynamic-import heavy client islands (lightbox, carousel); no large libraries on public pages (no moment/lodash/full icon packs — import individual lucide icons).
- YouTube and Google Maps load via click-to-load facades.
- **Budgets enforced in CI:** Lighthouse CI (mobile) Performance ≥ 85, Accessibility ≥ 95, SEO ≥ 95, Best Practices ≥ 95; first-load JS ≤ 150 KB gzip on content pages (check with `@next/bundle-analyzer`/size-limit).
- `eslint-plugin-jsx-a11y`, `axe-core` via Playwright on key pages; keyboard-only smoke test for nav, forms, dialogs.
- Playwright smoke: home loads, nav works on mobile viewport, ministries filter, give page copy button, `/join` happy path (against MSW), 404 page.
- Visual QA at 360 / 768 / 1280 px on real devices (low-end Android + iPhone Safari).

## 9. Error, loading and empty states (don't skip)

Every list has an empty state (e.g. Events → "No upcoming events — see our weekly programme"); every form has loading, success, field-error and server-error states; every route has `loading.tsx` skeleton and `error.tsx` with retry; offline/slow network toast on submit failure.

## 10. Handoff to the backend (end of Phase 1)

1. Freeze the **public contract**: list every `lib/content` function and form payload → write the matching Zod schemas in `packages/shared` → these become the NestJS DTOs and OpenAPI spec (`08` §3).
2. Convert MSW handlers into **contract tests** that run against the real API in CI (same requests, same expected shapes).
3. Export the final `content/*.json` as the **seed source** for Phase 2 (`packages/db/seed`).
4. Flip `CONTENT_SOURCE=api` on staging when Phase 2 exit criteria are met; keep JSON as an offline fallback for local dev.

## 11. Admin frontend notes (Phase 3 preview)

Vite + React Router + TanStack Query + `packages/api-client`; shell = shadcn `sidebar` + topbar (search, notifications bell with unread count polling every 45s, profile menu); a reusable **DataTable** (server-side pagination/sort/filter, column visibility, bulk selection, row actions, CSV export button); a reusable **EntityForm** pattern (react-hook-form + Zod from `packages/shared`); confirmation `alert-dialog` for destructive actions; permission-aware `<Can permission="…">` wrapper; consistent toasts and error boundaries; Tiptap editor component with image upload via `/admin/media`.
