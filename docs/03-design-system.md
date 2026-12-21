# 03 — Design System & UI Direction

> Goal: replace the current purchased-theme look (generic template shapes, repeated placeholder copy) with a **distinctive, warm, reverent and fast** design that feels like *St. John's*, not a template. This applies to the public site, the member area and the admin dashboard (admin is denser and more utilitarian but shares tokens).

All token values here are **[PROPOSED]**. Agent task D-0: sample the real brand colours from the logo files (`logofordarkbg.png`, `logoforlightbg.png`) and adjust the palette below so the logo sits naturally on both light and dark surfaces. Record final values in this file.

## 1. Design principles

1. **Welcome first.** A visitor must see service times, location and a way to contact/give within one scroll on a phone.
2. **Quiet confidence.** Generous whitespace, strong typography, real photography of *this* church. Decoration is minimal.
3. **Obvious next step.** One primary action per screen (Register, Give, Submit, Confirm).
4. **Forgiving forms.** Inline validation, preserved input on error, clear success states, no dead ends.
5. **Light.** No heavy sliders, autoplay video, or large JS bundles.
6. **Consistent.** Public, member and admin UIs share tokens and components.

## 2. Tone of voice

Warm, plain, reverent. Short sentences. First-person plural ("we", "our parish"). No marketing hype, no church jargon without explanation (explain "Confirmation", "Harvest", etc. once).
Examples — Good: "Join us this Sunday. Services at 7:00, 9:00 and 11:00 AM." Avoid: "Experience a transformational worship encounter!"

## 3. Visual language [PROPOSED]

### Colour and typography

Tokens live in `design/DESIGN.md` (white background, navy sampled from `logoforlightbg.png` `#002960` / `#001D44`, restrained dark gold `#8A6418` for Give, crest red `#FB2C20` reserved for the church logo; Source Serif 4 and Source Sans 3). Light mode first. Quality rules: `14`. `TODO(TBC: Q-02)` pending Communications & Publicity confirmation.

Status colours: success `#1F7A4D`, warning `#8F5600`, danger `#B3261E`.

### Spacing, radius, elevation
- 4-px base grid; section padding 64–96px desktop, 40–56px mobile.
- Radius 4–6px; shadows only on menus and dialogs.
- Max content width 1200px; reading width 68ch.

### Imagery
- Real photos of the church building, services, choir, events (from `02` §Asset migration). Warm, natural, candid. Consistent aspect ratios (16:9 hero, 4:3 cards, 1:1 team).
- Avoid stock clip-art and template shapes. Subtle patterns (e.g. a faint cross/arch motif drawn from the logo) may be used sparingly.
- Icons: one set (e.g. Lucide), 1.5px stroke.

### Motion
- Only in response to a user action (open, expand, confirm), 150–250ms. No scroll reveals or carousels. Respect `prefers-reduced-motion`.

## 4. Components (build once, reuse)

**Public:** site header (logo, primary nav, prominent **Give** button, mobile drawer), footer (contacts, hours, quick links, newsletter), hero, section heading, card (ministry / sermon / news / event / team), service-times table, announcement banner, empty state, breadcrumbs, FAQ accordion, gallery grid + lightbox, map embed (lazy), CTA band.

**Forms:** text/phone/email/date/select/textarea, radio cards (giving type, payment method), file/image upload with preview + crop, checkbox consent, stepper (multi-step registration), inline error + helper text, submit button with loading state, success/failure panel.

**Feedback:** toast, alert banner, skeleton loader, confirmation modal (destructive actions), status badges (pending/approved/confirmed/failed/active/inactive).

**Admin:** sidebar + topbar (search, notifications bell with unread count, profile menu), stat card, chart card (Chart.js bar/doughnut/line), data table (search, filters, sort, pagination, bulk select, row actions, export), detail drawer, tabs, filter chips, empty states.

## 5. Page layouts

### 5.0 Site structure (approved by project owner, D-10)

Organised around what visitors come to do. This is the source of truth for navigation; `02` §2 describes the **old** site, for content migration only.

| Menu | Pages (path) |
|------|--------------|
| **Visit** | Plan Your Visit (`/visit`: service times, directions, map, what to expect, FAQs) · Contact & Prayer (`/contact-us`) |
| **Worship** | Weekly Programme (`/program`) · Sermons (`/sermons`, with Watch live) · Sacraments (`/sacraments`) |
| **Get Involved** | Ministries (`/ministries`, grouped: Leadership, Departments, Fellowships) · Events (`/events`) · Classes & Requests (`/services`) |
| **About** | Mission, vicar's message, history timeline, links to Team and Gallery |
| **News** | News (`/blog`) · Announcements (`/announcements`) |
| **Buttons** | **Register** (`/join`) · **Give** (`/giving`) |

Footer: contacts, office hours, newsletter signup, privacy, terms.

**Redirects (301):** `/church-location/` and `/faqs/` → `/visit`; `/history/` → `/about-us`.

**Content rules:** hide the history counters until real figures are supplied; show only real church social accounts; no repeated filler text on cards.

### 5.1 Public site

| Page | Layout summary |
|------|----------------|
| **Home** | 1. Welcome with this Sunday's service times, *Plan your visit* and *Watch live* → 2. This week (announcements, upcoming events, empty state) → 3. Short message from the Vicar → 4. Latest sermon → 5. Ways to belong (ministries, *Register*) → 6. Give and prayer request → 7. Location and map |
| **About** | Mission, vicar's message, short history, leadership strip, CTA to Team/History |
| **Team** | Grid of leaders with photo, role, short bio |
| **Programme** | Weekly timetable (tabs or day rows) + current announcements list |
| **Ministries** | Filter chips (Leadership · Departments · Fellowships), card grid; detail page with description, leader, meeting time, "Join" CTA (members) |
| **Sacraments** | 4 cards → detail pages (what it is, requirements, how to apply, contact) with CTA (e.g. *Register for Confirmation class*) |
| **Events** | Upcoming list/cards + past; detail with *Register* button and QR; empty state |
| **Sermons** | Latest featured + grid, filters (series, year), each opens video |
| **News** | Article grid, article page |
| **Gallery** | Albums, masonry, lightbox |
| **Plan Your Visit** | Service times, what to expect, directions, map, parking, FAQs accordion |
| **Contact & Prayer** | Contact form, prayer request form, phones, email, office hours |
| **Announcements** | Current announcements, newest first |
| **Classes & Requests** | Cards for classes and sacrament requests with how to apply; online registration arrives in Phase 5 |
| **Give** | Ways to give (mobile money codes with copy buttons, bank accounts with copy buttons), **online giving form** (Phase 6), reassurance copy |
| **Register (member)** | Multi-step form (see `04` MEM-1), also reachable by QR |

### 5.2 Member area (`/account`)
Dashboard (welcome, upcoming registrations, quick Give), My profile (photo, details), My registrations, My giving (history + yearly total + receipts), My groups/ministries, Newsletter preferences, Security.

### 5.3 Admin (`/admin`)
Sidebar groups: **Overview** (Dashboard) · **People** (Members, Groups & Ministries, Subscribers) · **Activities** (Events, Services & Classes, Registrations) · **Finance** (Givings, Reports) · **Content** (News, Sermons, Programme, Team, Gallery, FAQs, Pages) · **Tools** (QR codes, Notifications, Settings, Users & roles, Audit log).
Dashboard cards: total members, new this month, pending approvals, giving this month, upcoming events + registrations; charts: members by zone/group (doughnut), registrations by month (bar), giving by type (pie), monthly trend (line); recent activity list.

## 6. Responsive rules
- Breakpoints: 360 (design baseline), 640, 768, 1024, 1280.
- Mobile nav: slide-in drawer; **Give** and **Register** remain visible in header or a sticky bottom bar on mobile.
- Tables on mobile collapse to stacked cards (admin) or horizontally scroll with sticky first column.
- Touch targets ≥ 44×44px.

## 7. Accessibility (WCAG 2.2 AA)
Semantic landmarks; skip link; visible focus ring; labels tied to inputs; error text linked with `aria-describedby`; form errors announced; colour is never the only signal (badges have text/icons); keyboard operable menus/modals (focus trap, Esc); alt text; captions/links for sermon video; `lang="en"`; reduced-motion support.

## 8. Performance budget
- LCP ≤ 2.5s on a mid-range phone over throttled "Fast 3G/4G".
- JS ≤ 150 KB gzip on public pages (Server Components + small client islands); no jQuery/large sliders.
- Images: responsive `srcset`, WebP/AVIF, `loading="lazy"` below the fold, explicit width/height (no layout shift).
- Fonts: ≤ 2 families, self-hosted, preloaded, subset.
- Embeds (YouTube, Maps) load on interaction (facade).
- Lighthouse mobile targets: Performance ≥ 85, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.

## 9. SEO & sharing
Per-page `<title>`/meta description (the live site already has good descriptions — reuse), Open Graph images, `Event` and `Organization`/`Church` JSON-LD, sitemap.xml, robots.txt, clean slugs, **301 redirects from every old URL** that changes (`/blog/...`, `/ministries/...`). Keep the same URL structure where sensible to preserve ranking.

## 10. Deliverables expected from the design phase
1. Tokens file (`resources/css/tokens.css`) + Tailwind theme.
2. Component library page (`/_styleguide`, dev-only, not routed in production).
3. Figma/HTML mockups for: Home, Ministries, Events, Give, Member registration, Admin dashboard (the legacy repo has `design/dashbord.pen` — a Pencil design file for the old dashboard; reference only).
