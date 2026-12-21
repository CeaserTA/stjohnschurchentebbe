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
- **Live `/faqs/` stale copy:** The live `/faqs/` page still says *"two Sunday services — 8:00am and 10:30am"* and lists an outdated phone/email (`+256 777 769 388`, `info@stjohnschurch.com`). `content/faqs.json` aligns service times and contacts with `/program/` and `/contact-us/`; Parish Office should review.
- **Ministry detail pages (28) & Gallery albums:** Not yet fully crawled into `content/gallery.json` and full ministry descriptions; will be completed when building P1-06 and P1-11.
- **Team photos:** Portraits for the first 3 leaders (Vicar, Lay Leader, Head of Laity) are downloaded; the remaining 23 leaders on `/team/` still need their portrait downloads when building P1-04.
- **Live-site image label swap:** On the live site and in `docs/02` §11 / `docs/16`, `20260708-142803-4eb4a68a.jpeg` is actually a duplicate portrait of the Vicar, whereas `20260708-111141-ab92693a.jpeg` is the wide photograph of the church building. Saved the church building photo at `apps/web/public/images/home/church-building.jpeg` and the congregation photo (`20260709-143813-81150bdb.jpeg`) at `apps/web/public/images/home/worship-service.jpeg`.
- **Plan Your Visit "What to expect" & Privacy/Terms legal text (`TODO(TBC: Q-11)`):** Needed for P1-04 and P1-15.
