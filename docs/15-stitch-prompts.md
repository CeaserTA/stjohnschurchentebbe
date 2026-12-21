# 15 — Google Stitch Prompts

Mockups are **reference and inspiration**. Where a mockup conflicts with `04`, `03` §5 or `14`, the docs win.

## How to use
1. Start a Stitch project and add `design/DESIGN.md` as the design system.
2. Upload real church photos and the logo.
3. Paste the **Base prompt** together with ONE page prompt. One page per generation.
4. Do the phone screen first. Then ask: "Make the desktop version of this screen. Use the extra width; do not just stretch it."
5. Fix one thing per follow-up message. Check every name, time and number.
6. Save approved screens (image + HTML) in `docs/design/mockups/`.

## Base prompt (include every time)
```
Design a screen for St. John's Parish Church, Entebbe, Uganda, an Anglican parish. Phone first (390px).
Visitors are parishioners and newcomers on mid-range Android phones and mobile data.
Follow DESIGN.md exactly. Calm, plain and human, like a printed parish bulletin, not a software landing page.
Header: logo and church name left, "Give" button and menu icon right. Desktop menu: Visit, Worship, Get Involved, About, News, then Register and Give.
Footer: Entebbe, Uganda; info@stjohnschurchentebbe.com; +256 755 094626; office hours Monday to Saturday 7am to 8pm; newsletter email field; Privacy; Terms.
Rules: use only the text I give. Where text or a photo is missing, show a plain box labelled with what is needed. Sentence case. Left aligned.
Never add: small uppercase labels above headings, gradients, glows, blurred glass, emoji, icon-in-circle feature rows, three identical cards in a row, numbered 01/02/03 markers, one coloured word in a headline, arrows on buttons, statistics, testimonials.
```

## Page prompts

### Home `/`
```
Home page. In order:
1. A large real photo of the church or congregation. Below it (not on top of busy areas): heading "St. John's Parish Church, Entebbe", one line "Growing together in faith, worship and service to Christ."
2. "This Sunday" timetable as plain rows: 7:00 AM; 9:00 AM (Sunday School 9:30); 11:00 AM (Sunday School 11:30); 3:00 PM Lugbara service. Buttons: "Plan your visit" (solid), "Watch live" (outline).
3. "This week": a short list of dated announcements. Then upcoming events, showing the empty state "No upcoming events. See the weekly programme."
4. Vicar's welcome: portrait, "Welcome to St. John's Church, Entebbe. It is a joy to welcome you to our church family.", signed Rev. Canon James Rocky Ssendegeya, Vicar.
5. Latest sermon: one large thumbnail, "Standing in Hope: Believing God's Promises Every Day", 5 July 2026, link "All sermons".
6. "Belong here": text links to Fellowships and Departments, button "Register as a member".
7. Two plain panels of different weight: Give (button "Ways to give"), and Prayer (button "Send a prayer request").
8. Map placeholder with "Get directions".
```

### Plan your visit `/visit`
```
Sections: service times timetable (same as Home); "What to expect" [content needed: dress, length, children, parking]; map and "Get directions"; common questions as a simple expandable list [content needed].
```

### Weekly programme `/program`
```
A readable timetable grouped by day, not a card grid. Sunday: services as above, Lugbara 3:00-5:00 PM. Monday to Friday: Morning Glory with Holy Communion 7:00-7:45 AM. Tuesday: Intercession 10:00 AM. Wednesday: online Lunch Hour Special 12:30 PM; Revival Fellowship 5:30 PM. Thursday: Joint choir practice 5:30 PM. Highlight today.
```

### Sermons `/sermons`
```
Latest sermon large with play button and "Watch live" link. Below, a list: thumbnail left, title, date. Titles: "Welcome to Our World Where Peace Reigns Supreme" (28 June 2026); "Heeding in Wisdom: Listening to and Applying Godly Counsel" (21 June 2026). Simple year and series filters.
```

### Sacraments `/sacraments` and detail
```
Screen 1: four stacked rows with photo: Holy Matrimony, Baptism, Confirmation, Holy Communion.
Screen 2: Confirmation detail with headings "What it is", "What you need", "How to apply", "Who to contact" [content needed], button "Contact the church office".
```

### Ministries `/ministries` and detail
```
Screen 1: tabs "Leadership", "Departments", "Fellowships". Compact list rows (name and one line), not cards. Fellowships shown: Sunday School; Fathers' Union; Mothers' Union; Youth Ministry; Choir; Good Samaritan Ministry.
Screen 2: Choir detail: "Music ministry and worship leadership", photo, meeting time, leader [content needed], button "Register your interest".
```

### Events `/events` and detail
```
Screen 1: "Upcoming" and "Past". Show the empty state with a link to the weekly programme.
Screen 2: event detail for "Confirmation class": date, time and place [content needed], description, "Register" button.
```

### Classes and requests `/services`
```
Plain list: Confirmation class, Baptism request, Holy Matrimony enquiry, Church magazine. Each shows how to apply [content needed] and "Contact the office". No online payment.
```

### About `/about-us`
```
Heading "About our church". Mission: "To worship God faithfully, grow together as a family of believers, and serve our community in Entebbe and beyond with compassion, generosity, and the love of Christ." Vicar's welcome with portrait. History as a simple vertical timeline with [year] and [event] boxes. Links to Our team and Gallery.
```

### Team `/team`
```
Portraits with name and role, two per row on phones: Rev. Canon James Rocky Ssendegeya, Vicar; Mub. Ian Mutambi, Lay Leader; Mrs. Olive Muhanguzi, Head of Laity.
```

### Gallery `/gallery`
```
Album covers with title and date [album names needed]. Second screen: photo grid of mixed sizes and a full-screen photo view with previous, next and close.
```

### News `/blog`, article, and Announcements `/announcements`
```
Screen 1: newest article with large photo, older ones as text rows with small photo.
Screen 2: article with title, author, date, photo, comfortable reading text.
Screen 3: announcements as a dated list, newest first. No photos.
```

### Contact and prayer `/contact-us`
```
Phones +256 755 094626, +256 772 430588, +256 772 651715, email, office hours. Contact form: name, phone, email, message, button "Send message". Separate prayer form: name (optional), request, checkbox "Keep private", button "Send prayer request".
```

### Give `/giving`
```
Quote: "God loves a cheerful giver." (2 Corinthians 9:7). Mobile money rows for FlexiPay, Airtel Money, MTN MoMo Pay, each with dial code, merchant code 000000 (placeholder) and "Copy" button. Bank accounts with placeholder numbers and "Copy". Note: "You can also give at any Sunday service."
```

### Register `/join`
```
Four step screens with a simple step indicator and large inputs:
1 About you: Full name, Date of birth, Gender, Marital status.
2 Contact: Phone number, Email (optional), Residential address (hint "Village and zone").
3 Church life: Date joined, Cell (North, East, South, West).
4 Finish: Profile photo (optional), "Create a login account" checkbox with password fields, newsletter checkbox unticked, consent checkbox (required), button "Register".
Also show an inline field error and a success screen "You are registered" with member number SJE-2027-000001.
```

### Page not found
```
"We couldn't find that page." Links: Home, Weekly programme, Contact us.
```
