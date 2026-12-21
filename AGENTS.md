# AGENTS.md — Instructions for AI coding agents

You are helping build the **St. John's Parish Church (Entebbe) Church Management System**. Read `README.md`, then the docs it indexes, before writing code. If this file conflicts with another doc, this file wins on *process*; `docs/04` wins on *what to build*.

## 1. Ground rules

1. **Docs are the spec.** Build what is in `docs/04-product-requirements.md`. If something is ambiguous, check `docs/12-open-questions-and-decisions.md`. If still unclear, ask — do not invent church policy (fees, membership rules, approval rules).
2. **Don't guess [TBC] items.** Use the documented default, leave a clearly marked `// TODO(TBC: Q-xx)` and mention it in your summary.
3. **Work in small vertical slices.** One task from `docs/11` at a time: schema → API → admin UI → public UI → tests (Phase 1 is frontend only, see `docs/13`). Don't scaffold the whole app in one go.
4. **Never commit secrets.** API keys, merchant codes in env/config only (see `docs/06`). `.env.example` must list every variable with a placeholder.
5. **Reuse legacy ideas, not legacy code.** You may read `St-Johns` for business logic hints (e.g. receipt numbering, group approval pivot). Do not copy debug scripts, inline JS, or test routes. See `docs/10`.
6. **Content comes from the live site.** Use the text, contacts and images in `docs/02`. Do not invent Bible verses, history, statistics, names or numbers. If the content is missing (e.g. the "Years in Ministry" counter), leave a placeholder flagged `[CONTENT NEEDED]`.
7. **Mobile first, low bandwidth.** Most members will use a phone on mobile data in Uganda. Target a fast first load (see performance budget in `docs/03`).
8. **Privacy by default.** We hold personal data (names, phones, dates of birth, children, giving records). Follow `docs/06` §Security & privacy. Giving data is visible only to finance roles.

## 2. Definition of done (every task)

- [ ] UI work follows `docs/14-design-quality-rules.md` and `docs/design/DESIGN.md`.
- [ ] Feature meets the acceptance criteria listed for its requirement ID in `docs/04`.
- [ ] Server-side validation with Zod schemas from `packages/shared`; authorization via NestJS permission guards (`docs/05`).
- [ ] Responsive at 360px, 768px, 1280px; keyboard accessible; visible focus states; alt text on images.
- [ ] Tests added (feature test minimum; unit tests for money, receipt numbers, status transitions).
- [ ] Server Components by default; no business logic in UI components; database access only in `apps/api`.
- [ ] No N+1 queries on list pages (eager load; paginate).
- [ ] Migrations are reversible and seeders are idempotent.
- [ ] Lint/format passes (`pnpm lint typecheck test`).
- [ ] Short summary: what changed, how to test, what is left, any new open question.

## 3. Conventions (stack: see `docs/06`)

- **Language/locale:** English (Uganda). Dates `d M Y` (e.g. `19 Jul 2026`); times 12-hour (`7:00 AM`). Timezone `Africa/Kampala`. Currency **UGX**, no decimals shown (`UGX 50,000`).
- **Phones:** store in E.164 (`+256755094626`); accept `0755094626` and normalise.
- **Naming:** Prisma models PascalCase singular, fields camelCase; RESTful endpoints under `/api/v1`; files kebab-case.
- **IDs:** public-facing identifiers use slugs or ULIDs, not sequential IDs, for members and receipts.
- **Statuses:** use Prisma/TypeScript enums, not magic strings.
- **Money:** one helper/value object; never float arithmetic.
- **UI copy:** warm, plain, reverent, short. No jargon. See tone in `docs/03`.

## 4. Things you must NOT do

- Do not add public "test" or "debug" routes, or leave `dd()`/`dump()`/`console.log` in committed code.
- Do not expose any endpoint that lists members, emails, phones or giving without authentication and authorization.
- Do not hotlink images from `stjohnschurchentebbe.com/stadmin/uploads/...` in production. Download them into the project's asset pipeline/storage (see `docs/02` §Asset migration).
- Do not store card numbers or mobile-money PINs. Ever.
- Do not auto-confirm a donation as "completed" from user input alone (see giving workflow in `docs/04` §FIN).
- Do not add dependencies without noting why in the PR/summary.
- Do not change the roles/permissions model without updating `docs/05`.

## 5. When you finish a task

Update, if affected: `docs/04` (requirement status), `docs/07` (schema), `docs/08` (routes), `docs/12` (decisions/questions). Keep docs and code in sync — the docs are how the *next* agent understands the project.
