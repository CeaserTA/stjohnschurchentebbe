# 12 — Open Questions & Decision Log

Agents: if a task touches an open question, use the **default** and mark `TODO(TBC: Q-xx)`. Humans: answer here and move the item to the Decision Log.

## A. Open questions

| ID | Question | Why it matters | Default until answered | Blocks | Owner |
|----|----------|----------------|------------------------|--------|-------|
| Q-02 | Official **brand colours/fonts** (logo source files, any brand guide)? | Design tokens | Sample from logo PNGs | P0-04 | Comms & Publicity |
| Q-03 | Members use the old form's cells (North/East/South/West). The live site schedules Harvest by six other zones (Virus, Kizungu, Kitooro, Katabi, Abayita, State House). How do they relate? | Harvest event targeting only | Treat Harvest zones as event text | P7-07 | Parish office |
| Q-04 | Can several family members share one phone number? Email? | Uniqueness/duplicate rules | Phone unique per member **with** override flag for households | P2-02 | Parish office |
| Q-05 | Is a new online registration **auto-approved** or does the office verify first (`pending`)? | Member status workflow | `pending` → office activates | P4-01 | Vicar/Secretary |
| Q-06 | Do we need household/family links (children registered under parents; minors)? Minimum age for self-registration? | Schema + consent for minors | No households in v1; under-18 requires guardian phone | P4-01 | Parish office |
| Q-07 | Who are the actual **staff users & roles** at launch (names/roles)? Who is Super admin? | Permissions seeding | Super admin = project owner | P2-04 | Vicar |
| Q-08 | **Payment gateway** (Phase 6b): pursue? Preferred provider? Settlement account? | Scope/cost | Not in v1 | P6-10 | Treasurer |
| Q-09 | **Giving funds/purposes** (Building, Harvest, Mission, Welfare…)? Which account receives which? Is *Harvest* a giving type? | Giving form & reports | Types: tithe/offering/donation/special_offering + free-text purpose | P6-01 | Treasurer |
| Q-10 | **Dual-control threshold:** amount above which a recorder can't self-confirm? Who verifies? | Finance controls | Recorder ≠ confirmer for any amount ≥ UGX 500,000 | P6-03 | Treasurer |
| Q-11 | **Data protection:** retention periods, who is the data protection contact, wording of consent & privacy policy (Uganda DPPA 2019)? Need registration with the regulator? | Legal compliance | Generic consent text; keep until deletion request | P1-15, P8-04 | Church legal advisor |
| Q-12 | **Photo consent** policy (esp. children) for gallery/team/sermons? | Image use | Only use images already public on the site | P0-03 | Comms |
| Q-13 | **Hosting & domain control:** who controls DNS/domain; current host; budget for VPS/storage/email/SMS? Supabase plan/limits for storage? | Deployment | VPS + Supabase Storage + transactional email | P0-02 | Project owner |
| Q-14 | **SMS provider** and budget? Is SMS needed at launch? | Notifications/OTP | No SMS in v1 | P7-06 | Project owner |
| Q-15 | **Analytics** preference (Plausible/GA4/none)? | Privacy/cookies | Privacy-friendly analytics | P1-15 | Comms |
| Q-16 | Real **counters** for history strip (sermons, years in ministry, baptisms)? Church founding year & history text? | Content | Hide counters; `[CONTENT NEEDED]` | P1-04 | Vicar |
| Q-17 | Correct **Sunday School time for the Lugbara service** (site says 3:30am)? Any other schedule typos? | Content accuracy | Show 3:30 PM, flag for confirmation | P1-05 | Parish office |
| Q-18 | Real **social media** profile URLs (current icons are placeholders)? Facebook/Instagram/X/YouTube? | Footer | Only YouTube until supplied | P1-01 | Comms |
| Q-19 | Should giving be **public/anonymous-capable** (guest gifts) and should we show totals publicly (e.g. building fund progress)? | UX & privacy | Guests allowed; no public totals | P6-02 | Vicar/Treasurer |
| Q-20 | Do we replace `/stadmin` immediately or run both during transition? Who currently has access to the old admin and its data/uploads (can we get a full export/backup)? | Content migration | Crawl public pages; request DB/uploads backup | P0-03 | Project owner |
| Q-21 | Languages: any Luganda/Lugbara/other UI or content needed at launch? | i18n scope | English only, i18n-ready | – | Vicar |
| Q-22 | Which **ministries are joinable** by members vs appointment-only offices? Who leads each (for scoped admin)? | Ministries flow | Fellowships joinable; leadership/departments not | P7-02 | Parish office |

## B. Decision log

| ID | Date | Decision | Status | Notes |
|----|------|----------|--------|-------|
| D-00 | 21 Dec 2026 | Start afresh; legacy repo is reference only | ✅ Agreed (project owner) | See `10` |
| D-00b | 21 Dec 2026 | Build order: website UI first, then system modules | ✅ Agreed (project owner) | See `11` |
| D-00c | 21 Dec 2026 | Reuse live-site content and images | ✅ Agreed (project owner) | See `02` |
| D-01 | 21 Dec 2026 | Stack: Next.js (website), React (admin), NestJS (API), PostgreSQL + Prisma, shadcn/ui | ✅ Agreed (project owner) | See `06` |
| D-02 | – | Role and permission tables (not a single `role` column) | ⏳ Proposed | `05`, `07` |
| D-03 | 21 Dec 2026 | Admin is a separate React app | ✅ Agreed (project owner) | See `06` |
| D-04 | – | Giving launches with **manual verification**; gateway later | ⏳ Proposed | Q-08 |
| D-05 | – | Phone is the primary member identifier; email optional | ⏳ Proposed | Uganda context |
| D-06 | – | Announcements remain merged into `events` (`type`) as in legacy | ⏳ Proposed | `07` |
| D-07 | – | Content management (news, sermons, programme, etc.) is in scope | ⏳ Proposed | Gap in original feature list |
| D-10 | 21 Dec 2026 | New site structure: Visit, Worship, Get Involved, About, News + Register and Give | ✅ Agreed (project owner) | See `03` §5.0 |
| D-09 | 21 Dec 2026 | Registration fields are those of the old system's form; its cells replace zones | ✅ Agreed (project owner) | See `04` MEM-1 |
| D-08 | – | Stable short URLs (`/join`, `/give`, `/e/{slug}`) for QR codes | ⏳ Proposed | `08` |
| D-11 | 21 Dec 2026 | Interactive Google Map loads automatically on page load (no click-to-load button); album pages use a Masonry gallery layout | ✅ Agreed (project owner) | Overrides `04` WEB-12 click-to-load map note |

## C. Change log (docs)

| Date | Change | By |
|------|--------|----|
| 21 Dec 2026 | Initial documentation set created from the live site and legacy repo | Claude |
| 21 Dec 2026 | Docs aligned to the Next.js / NestJS / Prisma stack | Claude |
