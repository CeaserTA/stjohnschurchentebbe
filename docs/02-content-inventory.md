# 02 — Content Inventory (from the live site)

Source: https://stjohnschurchentebbe.com — captured **21 Dec 2026**. This is the authoritative content to migrate. Do not invent additional content. Items marked **[CONTENT NEEDED]** were not retrievable or are placeholders on the live site.

> **Agent task C-0:** Before Phase 1 build, crawl every page listed under §2 (only the pages marked ✅ were captured in detail while writing this doc) and save the copy/images into `content/` (Markdown + JSON) and `assets/`. Update this file's status column.

## 1. Brand & global elements

| Item | Value |
|------|-------|
| Name | St. John's Parish Church, Entebbe (short: "St. John's") |
| Tagline | "A warm and welcoming parish family in Entebbe, growing together in faith, worship, and service to Christ." |
| Logo (for dark bg) | https://stjohnschurchentebbe.com/assets/images/logo/logofordarkbg.png |
| Logo (for light bg) | https://stjohnschurchentebbe.com/assets/images/logo/logoforlightbg.png |
| Footer motif words | WORSHIP · GROW · SERVE · LOVE |
| Primary CTA in header | **Give Now** → `/giving/` |
| Email | info@stjohnschurchentebbe.com |
| Phones | +256 755 094626 (primary), +256 772 430588, +256 772 651715 |
| Address | St. John's Parish Church, Entebbe, Uganda |
| Map | https://www.google.com/maps/place/St.+John%27s+Parish+Church,+Entebbe |
| Working hours | Mon–Sat 7:00 AM–8:00 PM; Sunday: Open |
| YouTube | https://www.youtube.com/@st.johnsparishentebbeofficial |
| Social links | Facebook/Twitter/LinkedIn/Pinterest icons exist but point to the generic root domains (placeholders). **[CONTENT NEEDED]** real church profile URLs. Don't ship placeholder links. |

## 2. Sitemap (current)

> This is the **old** site, kept so all its content gets migrated. The new structure is in `03` §5.0.

| Section | URL | Captured |
|---------|-----|----------|
| Home | `/` | ✅ |
| About Us | `/about-us/` | ✅ |
| Team | `/team/` | ⬜ crawl |
| History | `/history/` | ⬜ crawl |
| Church Program | `/program/` | ✅ |
| FAQs | `/faqs/` | ⬜ crawl |
| Church Location / Direction | `/church-location/` | ⬜ crawl |
| Gallery | `/gallery/` | ⬜ crawl |
| Ministries (index) | `/ministries/` | ✅ |
| Ministry detail pages | `/ministries/{slug}/` (28) | ⬜ crawl each |
| Sacraments (index) | `/sacraments/` | ✅ |
| Sacrament detail | `/sacraments/{holy-matrimony|baptism|confirmation|holy-communion}/` | ⬜ crawl |
| Events | `/events/` | ⬜ (home shows "No upcoming events yet") |
| Sermons | `/sermons/` | ⬜ crawl full archive |
| News & Updates (blog) | `/blog/`, `/blog/{slug}/` | ⬜ crawl |
| Contact | `/contact-us/` | ⬜ crawl |
| Giving | `/giving/` | ✅ |

Existing site features to preserve: **prayer request form**, **newsletter subscribe** (footer on every page), **contact form**, **YouTube live/online service link**, **gallery**, **sermon archive with thumbnails + dates**, **blog/announcements**.

## 3. Home page content (✅)

**Hero slides (3):**
1. "Together In Christ" / **We Are St. John's Parish Church** / tagline / CTA *Get In Touch* → `/contact-us/`
2. "Welcome Home" / **A Place To Belong & Grow** / "Whether you're visiting for the first time or looking for a church to call home, we invite you to belong here." / CTA *Learn About Us* → `/about-us/`
3. "Join Us This Sunday" / **Worship With Our Community** / "Experience uplifting worship, sound teaching, and genuine fellowship every week at St. John's Parish Church." / CTA *Our Ministries* → `/ministries/`

**Vicar's message** (also on About):
> **Welcome to St. John's Church, Entebbe!**
> It is a joy to welcome you to our church family. Whether you are exploring the Christian faith, searching for a place to worship, or simply visiting our website, we pray you will experience the love of Christ and find a welcoming community where you can grow in faith and fellowship. We look forward to worshipping with you.
> **In Christ's Service, Rev. Canon James Rocky Ssendegeya** — *Vicar, St. John's Church, Entebbe*
> Verse: *"And whatever you do in word or deed, do all in the name of the Lord Jesus, giving thanks to God the Father through Him."* — Colossians 3:17 (NKJV)

**Our History strip:** "A Christ-Centered Fellowship for All" with three counters: *Sermons Preached*, *Years in Ministry*, *Baptisms Performed* (the numeric values are rendered by JavaScript and were not retrievable) — **[CONTENT NEEDED]** actual numbers; or remove the counters until confirmed.

**Services & Worship (4 cards):** Choir & Music Ministry · Faith & Fellowship · Special Prayer Sessions · Recorded Sermons (each currently has generic placeholder copy: "Step into a place of reverence and community… Embrace the timeless traditions." — **rewrite with real, specific copy [CONTENT NEEDED]**).

**Ministries & Community teaser:** Vicar · Lay Reader · Head of Laity → *View Ministries*.

**Upcoming Events:** currently empty ("No upcoming events yet — check back soon."). New design needs a good empty state.

**Sermon Archive ("Faith Comes by Listening"):** latest 3 sermons with thumbnail, date, title, link to YouTube channel.

**Church community team:** Rev. Canon Rocky Ssendegeya — Vicar · Mub. Ian Mutambi — Lay Leader · Mrs. Olive Muhanguzi — Head of Laity.

**We're Here For You:** *Submit a Prayer Request* form. **Giving callout:** "Want to give back to the Lord? Your generosity helps sustain the ministries and mission of St. John's Parish Church. See all the ways you can give, including Mobile Money and FlexiPay." → *Ways To Give*.

**News & Updates:** latest post(s), e.g. "This Sundays' announcements 19th/July/2026" by Mubuulizi Ian Mutambi.

**Online Church Service:** *Watch Live on YouTube*. **Footer:** newsletter subscribe, quick links (Home, About, Sermons, Events, Give), pages (Ministries, Our Team, News & Updates, Gallery, Contacts), contact block, social icons, copyright "© 2026 St. John's Parish Church Entebbe".

## 4. About Us (✅)

- **Our Mission:** "To worship God faithfully, grow together as a family of believers, and serve our community in Entebbe and beyond with compassion, generosity, and the love of Christ."
- **A Message From Our Parish:** "We are a warm and welcoming community of believers committed to growing in faith, serving others, and sharing the love of Christ. Whether you're exploring church for the first time or looking for a place to call home, we invite you to join us and experience the love and fellowship of our congregation."
- Plus Vicar's message, history counters, 6 most recent sermons, team strip.

## 5. Weekly programme (✅ — `/program/`)

| Day | Service | Time / audience |
|-----|---------|-----------------|
| Sun | **Sunday Worship Services** | 1st service 7:00–8:30 AM · 2nd service 9:00–10:30 AM (Sunday School 9:30 AM) · 3rd service 11:00 AM–12:30 PM (Sunday School 11:30 AM) · **Lugbara service 3:00–5:00 PM** (Sunday School 3:30 — *site says "3:30am", almost certainly a typo for PM; confirm*) |
| Mon–Fri | Morning Glory with Holy Communion | 7:00–7:45 AM, all Christians |
| Tue | Intercession | 10:00 AM, Intercessors |
| Wed | Midweek Prayer & Fellowship | 12:30 PM online "Lunch Hour Special"; 5:30 PM Revival Fellowship, all believers |
| Thu | Joint Choir Practices | 5:30 PM, choir members |
| Fri | Healing and Deliverance Service | 6:00 PM, all Christians who desire to seek God |
| Sat | Ministry & Fellowship Group Meetings | 9:00 AM Prayer School/Intercession; 4:00 PM Choir practices |

**Weekly Announcements (as captured; these are time-bound examples of the content type the CMS must support):**
- 13 Sep 2026 — *Archdeacon's Farewell*: farewell in all services.
- Ongoing — *Pastoral visits*: arrange via the Mubuulizi's office.
- 27 Sep 2026 — *Medical Camp* (Health Department): health education, NCD screening, malaria treatment, HIV testing, Hepatitis B, deworming, iron/Vitamin A/zinc, eye checks, dental care. Basis: Matthew 9:35.
- Ongoing — *Church Magazine*: copies available at UGX 20,000.
- 18 Oct 2026 — *Harvest Season* by zone: Virus 18 Oct · Kizungu 25 Oct · Kitooro 1 Nov · Katabi 8 Nov · Abayita 15 Nov · State House 22 Nov · Climax of all zones 29 Nov.
- 23 Aug 2026 — *Youth and Teens Sunday* (Teens service every Sunday through the holidays).
- Ongoing — *Confirmation classes registration*: contact Ms Blessed Atwongyeire; classes every **Saturday 3:00 PM**.

> **Product insight:** Confirmation class sign-up, Medical Camp, Harvest by zone and Youth/Teens services are all *registrations* the church already handles manually. They are the first real-world use cases for the Events/Services registration module.

## 6. Giving (✅ — `/giving/`)

Verse: "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver." — 2 Corinthians 9:7.

| Method | Dial code | Merchant code |
|--------|-----------|---------------|
| FlexiPay | `*291#` | 110723 |
| Airtel Money | `*185*9#` | 6372900 |
| MTN MoMo Pay | `*165*3#` | 190475 |

| Bank | Account name | Account no. |
|------|--------------|-------------|
| Stanbic Bank | St. Johns Parish Entebbe | 9030005915022 |
| Stanbic Bank | St. Johns Church-Entebbe | 9030005915383 |
| Equity Bank (USD account, branch noted on site) | St Johns Church Entebbe | 1046201814130 |

"Prefer to give in person?" — welcome at any Sunday service or contact the Church Office.

> These details are public on the site. In the new system they must live in **editable settings/database records** (not hard-coded in templates), so the treasurer can update them. **Verify all numbers with the treasurer before launch.** Whenever shown, include which account is for what (e.g. general vs. building fund) **[TBC Q-09]**.

## 7. Ministries (✅ — 28 on the live site)

Each has a title, a one-line tagline and a detail page `/ministries/{slug}/`.

**Leadership & administration**
1. Vicar — Overall Leadership & Pastoral Oversight
2. Lay Reader — Preaching, Teaching & Administrative Support
3. Head of Laity — Parish Representation & Laity Coordination
4. Chief Warden — Facilities, Operations & Security
5. Secretary to the Parish Council — Records, Communication & Governance
6. Representative to the Archdeaconry — Liaison & Diocesan Obligations
7. Treasury & Finance — Accountability, Systems & Stewardship

**Departments**
8. Communication & Publicity — Branding, Media & Digital Presence
9. Mission & Evangelism — Outreach, Discipleship & Community Transformation
10. Health Department — Promoting a Healthy Congregation & Environment
11. Protocol & Security — Hospitality, Safety & Crowd Management
12. Estates & Planning — Property Management, Infrastructure & Development
13. Building & Construction — Completing and Securing Church Infrastructure
14. Transport & Logistics — Coordinating Transport & Logistics for Parish Programs and Events
15. Education — Parish School Development & Academic Excellence

**Fellowships & groups**
16. Sunday School — Children's Christian Education & Discipleship
17. Fathers' Union (FU) — Faith, Family, and Men's Ministry
18. Mothers' Union (MU) — Faith, Family & Women's Ministry
19. Christian Women Fellowship (CWF) — Women's Spiritual Growth & Community
20. Christian Men Fellowship (CMF) — Men's Spiritual Growth & Community
21. Youth Ministry — Engaging and Equipping the Next Generation
22. Sons of the King (SOK) — Men's Youth Fellowship
23. Daughters of the King (DOK) — Women's Youth Fellowship
24. Seniors Ministry — Honouring, Supporting & Engaging the Elderly
25. Choir — Music Ministry & Worship Leadership
26. Good Samaritan Ministry — Welfare, Compassion & Social Support
27. Naomi Ministry — Supporting Widows and Their Families
28. People with Disabilities (PWD) — Inclusion, Support & Advocacy

> **Design note:** these group naturally into *Leadership*, *Departments*, *Fellowships*. The new Ministries page should filter/group by these categories. Members can join *fellowship-type* ministries; leadership roles are appointments, not joinable (see `07` `ministries.type`).

## 8. Sacraments (✅ — index only)

Holy Matrimony (Weddings) · Baptism · Confirmation · Holy Communion. Detail pages not captured. **[CONTENT NEEDED]**: requirements, process and contacts for each (e.g. what a couple must bring for a wedding).

## 9. Team (names captured from home/about)

| Name | Role |
|------|------|
| Rev. Canon James Rocky Ssendegeya | Vicar |
| Mub. Ian Mutambi | Lay Leader (also appears as "Lay Reader" and as blog author "Mubuulizi Ian Mutambi") |
| Mrs. Olive Muhanguzi | Head of Laity |

Full team page not captured; crawl `/team/`.

## 10. Sermons & news

- Sermons are entries with *thumbnail, date, title* linking to the YouTube channel (not individual videos). Recent examples (2026): "Standing in Hope: Believing God's Promises Every Day" (5 Jul), "Welcome to Our World Where Peace Reigns Supreme" (28 Jun), "Heeding in Wisdom: Listening to and Applying Godly Counsel" (21 Jun), "Praying in Faith: Speaking to God with Expectation" (14 Jun), "Working in Purpose: Fulfilling Your God-Given Calling Daily" (7 Jun), "Living by Scripture: Building a Foundation on God's Holy Word" (31 May).
- New design should link each sermon to its **specific** YouTube video (add `youtube_url`) rather than the channel root, and optionally speaker, scripture and series.
- Blog: "This Sundays' announcements 19th/July/2026" by Mubuulizi Ian Mutambi, 18 Jul 2026.

## 11. Asset migration

Current images live at `https://stjohnschurchentebbe.com/stadmin/uploads/<timestamp>-<hash>.jpeg` and `/assets/images/...`. Examples seen:

| Use | URL |
|-----|-----|
| Church building (Vicar section) | `/stadmin/uploads/20260708-142803-4eb4a68a.jpeg` |
| Worship service | `/stadmin/uploads/20260708-111141-ab92693a.jpeg` |
| History thumbs | `/stadmin/uploads/20260708-112239-72f78363.jpeg`, `/stadmin/uploads/20260708-112318-5b1672a9.jpeg` |
| Choir & Music | `/stadmin/uploads/20260709-143730-76c207e9.jpeg` |
| Faith & Fellowship | `/stadmin/uploads/20260709-143813-81150bdb.jpeg` |
| Recorded sermons | `/stadmin/uploads/20260708-140004-cd563913.jpeg` |
| Special prayer (template stock) | `/assets/images/thumbs/service-african-prayer.jpg` |
| Team: Vicar / Mutambi / Muhanguzi | `/stadmin/uploads/20260708-112725-2ef66f2f.jpeg`, `…112807-26d4c966.jpeg`, `20260709-142406-75174da7.jpeg` |

**Rules**
1. **Download** originals into `assets/source-images/` and then process into optimised responsive variants (WebP/AVIF + JPEG fallback). Don't hotlink in production (the old site may be retired).
2. Keep an `assets/manifest.json` mapping `old_url → new_path → alt_text → usage`.
3. Template decoration (`/assets/images/shapes/*`, `/icons/*`) is from a purchased theme — **do not reuse**; the new design uses its own visual language. Reuse logos, photos and church-owned imagery only.
4. Write real `alt` text for every image. Compress: hero ≤ 250 KB, cards ≤ 80 KB.
5. Confirm photo consent for identifiable people, especially children **[TBC Q-12]**.

## 12. Issues on the current site to fix in the redesign

- Placeholder social links (generic root domains).
- Counters with missing values; generic duplicated placeholder copy in the "Services And Worship" cards.
- "Sunday School — 3:30am" likely a typo.
- Sermons link to the channel, not individual videos.
- Events section is empty most of the time — needs an empty state that points to the weekly programme.
- Theme boilerplate ("Divine Adoration", "Hope Restored", "Come as you are." as section eyebrows) — keep only copy that adds meaning.
- The Give page lists mobile-money codes but there is no way to record a gift or get a receipt.
