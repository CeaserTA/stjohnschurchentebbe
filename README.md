# St. John's Parish Church, Entebbe — Church Management System (CMS)

> **Start here.** This folder is the single source of truth for what we are building and why.
> Every AI agent and developer must read `AGENTS.md` first, then the documents below in order.

## What this project is

A rebuild of the St. John's Parish Church (Entebbe, Uganda) digital presence, in two parts:

1. **A redesigned public website** that keeps all current content from https://stjohnschurchentebbe.com but with a much better UI.
2. **A church management system** behind it: online member registration (replacing today's paper forms), events, service/sacrament registrations, giving/tithes, groups, notifications, QR codes and an admin dashboard.

We previously built a Laravel prototype (https://github.com/CeaserTA/St-Johns) but never finished it. **We are starting afresh**, re-implementing the same feature set on a cleaner foundation. The old repo is a *reference*, not a base to extend. See `docs/10-legacy-codebase-notes.md`.

**Stack:** Next.js (website), React (admin), NestJS (API), PostgreSQL + Prisma, shadcn/ui. Details in `docs/06`.

**Build order:** website UI first (Phase 1), then the backend, admin and system features (Phases 2–8). See `docs/11-implementation-plan.md`.

## Document index (read in this order)

| # | File | Purpose |
|---|------|---------|
| – | [`AGENTS.md`](AGENTS.md) | Rules of engagement for AI coding agents. **Read first.** |
| 01 | [`docs/01-project-overview.md`](docs/01-project-overview.md) | Vision, church context, users, goals, scope, success metrics |
| 02 | [`docs/02-content-inventory.md`](docs/02-content-inventory.md) | Everything on the live site we must reuse: sitemap, copy, contacts, giving details, ministries, programme, image URLs |
| 03 | [`docs/03-design-system.md`](docs/03-design-system.md) | UI/UX direction, tokens, components, page layouts, accessibility |
| 04 | [`docs/04-product-requirements.md`](docs/04-product-requirements.md) | Functional requirements with IDs and acceptance criteria |
| 05 | [`docs/05-roles-and-permissions.md`](docs/05-roles-and-permissions.md) | Who can do what |
| 06 | [`docs/06-architecture-and-stack.md`](docs/06-architecture-and-stack.md) | Tech stack, project structure, conventions, security, deployment |
| 07 | [`docs/07-database-schema.md`](docs/07-database-schema.md) | Proposed data model (improved from the legacy schema) |
| 08 | [`docs/08-routes-and-sitemap.md`](docs/08-routes-and-sitemap.md) | Public, member and admin routes |
| 09 | [`docs/09-integrations.md`](docs/09-integrations.md) | MailerLite, storage, email, mobile money, SMS, QR |
| 10 | [`docs/10-legacy-codebase-notes.md`](docs/10-legacy-codebase-notes.md) | What the old repo contains, what to reuse, what to avoid |
| 11 | [`docs/11-implementation-plan.md`](docs/11-implementation-plan.md) | Phased plan broken into agent-sized tasks |
| 12 | [`docs/12-open-questions-and-decisions.md`](docs/12-open-questions-and-decisions.md) | Unresolved questions and the decision log |
| 13 | [`docs/13-frontend-implementation-guide.md`](docs/13-frontend-implementation-guide.md) | How to build the website (Phase 1) |
| 14 | [`docs/14-design-quality-rules.md`](docs/14-design-quality-rules.md) | Anti-slop rules, allowed React Bits, agent skills |
| 15 | [`docs/15-stitch-prompts.md`](docs/15-stitch-prompts.md) | Google Stitch prompts |
| – | [`docs/design/DESIGN.md`](docs/design/DESIGN.md) | Design tokens for Stitch and agents |
| 16 | [`docs/16-mockups-and-assets.md`](docs/16-mockups-and-assets.md) | Approved mockups, real content and images |
| – | [`docs/reference/schema.prisma`](docs/reference/schema.prisma) | Reference Prisma schema |

## Status legend used across docs

- **[CONFIRMED]** — taken from the live site, the legacy repo, or stated by the project owner.
- **[PROPOSED]** — a recommendation by the documentation author. Change it if you disagree; record the change in `docs/12`.
- **[TBC]** — needs input from the church or project owner before building. Agents must **not guess** on these; they should ask or use the documented default.

## Source material

- Live site: https://stjohnschurchentebbe.com (content, images, contacts)
- Legacy code: https://github.com/CeaserTA/St-Johns (Laravel 12 prototype, reference only)
- Member registration fields: taken from the old system's form (`docs/04` MEM-1).
