# Missing & Unverified Content (`content/MISSING.md`)

Everything listed here needs confirmation or supply from St. John's Parish Church before launch. Nothing has been invented.

## Open Questions & Confirmations (`docs/12`)

1. **Brand colours (`TODO(TBC: Q-02)`):** Sampled directly from `logo-light-bg.png` (`#002960` primary navy, `#001D44` dark navy, `#FB2C20` cross red). Using `#002960` navy for primary headings/actions and `#8A6418` dark gold for Give buttons so the logo sits naturally on white surfaces without Give looking like an error state. Needs sign-off from Communication & Publicity.
2. **Lugbara Sunday School time (`TODO(TBC: Q-17)`):** Live `/program/` lists `3:30am`. Displayed as `3:30 PM` pending Parish Office confirmation.
3. **Social media URLs (`TODO(TBC: Q-18)`):** Live site Facebook, X/Twitter, LinkedIn, and Pinterest icons point to generic root domains. Only YouTube (`https://www.youtube.com/@st.johnsparishentebbeofficial`) is shown until real church profile URLs are supplied.
4. **History counters (`TODO(TBC: Q-16)`):** Numeric values for *Sermons Preached*, *Years in Ministry*, and *Baptisms Performed* were JS-rendered placeholders on the live site. Hidden until confirmed. (Note: `/history/` prose confirms founding year **1908** and **118 years**.)
5. **Giving account purposes & verification (`TODO(TBC: Q-09)`):** Mobile money merchant codes and bank account numbers in `content/giving-accounts.json` are copied from the live `/giving/` page. The Treasurer must verify every code/account number and label which fund/purpose each account serves (e.g. general vs building fund) before launch.
6. **Photo consent (`TODO(TBC: Q-12)`):** Only photos already published on `stjohnschurchentebbe.com` have been downloaded. Confirm written/parish photo consent, especially for any gallery photos showing children.

## Content Gaps Discovered During Crawl

- **Individual sermon YouTube URLs & Scripture references:** All 6 sermons on the live `/sermons/` page link to the channel root (`https://www.youtube.com/@st.johnsparishentebbeofficial`) rather than specific video URLs, and lack scripture references / series names. Sermon #6 (*Living by Scripture*, 31 May 2026) has no speaker listed on the live page.
- **Current upcoming events:** Live `/events/` currently has no upcoming events ("No upcoming events yet — check back soon."). Homepage displays the plain empty state pointing to the weekly programme.
- **Dated parish announcements for the current week:** The 4 dated announcements crawled from `/program/` (Aug–Oct 2026) are past relative to Dec 2026; the 3 ongoing parish notices (*Confirmation classes registration*, *Pastoral visits*, *Church magazine*) are currently shown as active on the homepage until new weekly notices are supplied.
- **Live `/faqs/` stale copy (needs Parish Office confirmation):** The live `/faqs/` page still says *"two Sunday services — 8:00am and 10:30am"* and lists an outdated phone/email (`+256 777 769 388`, `info@stjohnschurch.com`). `content/faqs.json` keeps the corrected Sunday service times (`7:00 AM`, `9:00 AM`, `11:00 AM`, `3:00 PM`) and current parish contacts (`+256 755 094626`, `info@stjohnschurchentebbe.com`) aligned with `/program/` and `/contact-us/`. **The Parish Office must confirm these updated FAQ answers before launch.**
- **Plan Your Visit — "What to expect" details:** The live site does not yet publish specific guidance on dress, typical service length, children's check-in, or parking. On `/visit`, only confirmed facts (service duration from `/program/`, Sunday School times, and parish welcome copy from `/about-us/`) are shown; specific parking and children's check-in guidance still needs confirmation from the Parish Office.
- **Ministry detail pages (28) & Gallery albums:** Not yet fully crawled into `content/gallery.json` and full ministry descriptions; will be completed when building P1-06 and P1-11.
- **Team photos:** All 28 parish leadership portraits from `/team/` have been downloaded into `apps/web/public/images/team/` and listed in `content/assets/manifest.json`. Confirm photo consent (`TODO(TBC: Q-12)`) and verify titles/spelling with the Parish Office.
- **Live-site image label swap (resolved in `docs/16`):** On the live site, `20260708-142803-4eb4a68a.jpeg` is a duplicate portrait of the Vicar, whereas `20260708-111141-ab92693a.jpeg` is the wide photograph of the church building. `docs/16-mockups-and-assets.md` and `content/assets/manifest.json` now match reality (`home/church-building.jpeg` = church building, `home/worship-service.jpeg` = congregation photo `20260709-143813-81150bdb.jpeg`).
- **Privacy/Terms legal text (`TODO(TBC: Q-11)`):** Needed for P1-15.
