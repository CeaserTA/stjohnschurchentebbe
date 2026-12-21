# 01 — Project Overview

## 1. Background

St. John's Parish Church, Entebbe (Church of Uganda / Anglican) is a large parish with multiple Sunday services (including a Lugbara-language service), 28 ministries and departments and departments, and a weekly programme of prayer, fellowship and outreach.

**Today:**
- A public website exists at https://stjohnschurchentebbe.com with sermons, news, programme, ministries, sacraments, team, gallery, giving information, a prayer-request form and a newsletter signup. It has a small custom admin area (`/stadmin`) used to manage content.
- **Member registration is done on paper.** There is no digital member database, no online event/class registration, and giving is only *described* on the site (mobile-money merchant codes and bank accounts) — nothing is tracked.

**Problem:** paper records are hard to search, easy to lose, impossible to analyse, and cannot support communication, follow-up, or financial accountability.

## 2. Vision

> One trustworthy digital home for St. John's: a welcoming website for the public, and a simple, secure system that lets church leaders know and serve their people.

## 3. Goals

| # | Goal | Measure of success |
|---|------|--------------------|
| G1 | Replace paper member registration with online/QR registration | ≥ 80% of new members registered digitally within 3 months of launch |
| G2 | Give the public a modern, fast, mobile-friendly website | Lighthouse mobile performance ≥ 85, accessibility ≥ 95 |
| G3 | Give leadership a live view of membership and engagement | Admin dashboard shows member counts, growth, zones/groups |
| G4 | Track giving with accountability | Every gift has a reference, status, verifier and receipt; monthly CSV export |
| G5 | Make event/class registration (e.g. Confirmation classes, Medical Camp) digital | Registrations collected via a link or QR code |
| G6 | Let non-technical staff manage content | Comms team can post news, sermons, events without a developer |

## 4. Users

| Persona | Description | Key needs |
|---------|-------------|-----------|
| **Visitor / seeker** | First-time visitor on a phone | Service times, location, what to expect, contact, give |
| **Member** | Registered parishioner | Register once, update profile, join ministry/zone, register for events, see own giving, get news |
| **Guest participant** | Non-member joining an event or giving | Register/give with name + phone, no account |
| **Parish office / secretary** | Runs daily admin | Register walk-ins, edit records, manage registrations, export lists |
| **Treasurer / finance** | Handles giving | Verify payments, reconcile, issue receipts, export |
| **Communications & Publicity** | Runs website content | Publish news, sermons, events, gallery, programme |
| **Ministry / zone leader** | Leads a group | See and approve their group's members |
| **Vicar / Parish Council** | Leadership | Dashboard, trends, reports |

Roles are detailed in `05-roles-and-permissions.md`.

## 5. Scope

### In scope
1. Redesigned public website with **all current content migrated** (`02-content-inventory.md`).
2. **Content management** for the public site (news, sermons, events, programme announcements, team, ministries, gallery, FAQs). *The feature list from the project owner did not mention this, but the current site has it and it must not regress — see requirement CMS-\*.*
3. Member registration and profiles (+ optional login accounts).
4. Events and services/sacrament-class registration for members and guests.
5. Giving/tithe recording, verification, receipts, reporting.
6. Groups (cell groups/zones) and ministries with an approval workflow.
7. Admin dashboard with analytics.
8. Admin notifications.
9. QR code generation.
10. Newsletter subscription (MailerLite).

### Out of scope (for now)
- Automated, gateway-integrated card/mobile-money payments (Phase 6b; manual verification first).
- Native mobile apps (the site must be a great mobile web experience / PWA-ready).
- Live streaming hosting (we link to YouTube).
- Full accounting/ledger software, payroll, inventory.
- Multi-parish / multi-tenant support (single parish).

## 6. Principles

1. **Simple for the least technical person in the office.** If staff need training for a basic task, redesign it.
2. **Reverent but modern.** Warm, welcoming, uncluttered; not corporate and not cluttered with decoration.
3. **Phone-first.** Design at 360px wide first.
4. **Trust & privacy.** People share personal and financial information with the church; protect it.
5. **Work with imperfect connectivity.** Light pages, clear loading and error states, forms that don't lose data.
6. **Everything auditable.** Who confirmed a gift, who approved a member, who changed what.

## 7. Constraints & context

- **Location/timezone:** Entebbe, Uganda; `Africa/Kampala` (UTC+3). Currency UGX (a USD bank account also exists).
- **Payments:** Mobile money (MTN MoMo, Airtel Money, FlexiPay) is dominant; bank transfer is secondary; card is rare.
- **Connectivity:** variable; data is expensive. Keep pages light.
- **Contact identity:** many members will have a phone number but not an email. **Phone must be a first-class identifier; email optional.**
- **Languages:** English primary; a Lugbara-language service exists. Multi-language UI is not required in v1 but copy should not hard-code in ways that block it later.
- **Data protection:** Uganda's Data Protection and Privacy Act, 2019 applies to personal data we collect. Confirm obligations with the church's advisor (consent text, retention, access requests). See `06` §Security & privacy.
- **Team:** small; AI-agent-assisted development; church staff are not developers.

## 8. Glossary (church terms used in the system)

| Term | Meaning |
|------|---------|
| Vicar | Head of the parish (currently Rev. Canon James Rocky Ssendegeya) |
| Mubuulizi (Mub.) | Lay Reader/lay minister (Luganda: preacher) |
| Head of Laity | Parish lay leadership representative |
| Chief Warden | Facilities/operations/security lead |
| Parish Council | Governing body of the parish |
| MU / FU | Mothers' Union / Fathers' Union |
| CWF / CMF | Christian Women / Men Fellowship |
| SOK / DOK | Sons / Daughters of the King (youth fellowships) |
| PWD | People With Disabilities ministry |
| Cell (Zone) | A member's cell: North, East, South or West |
| Harvest zone | Areas used to schedule Harvest (e.g. Kitooro, Katabi); relation to cells is Q-03 |
| Cell group | Small neighbourhood fellowship group. Legacy system used North/East/South/West. |
| Harvest | Annual fundraising season, run zone-by-zone |
| Sacraments (on site) | Holy Matrimony, Baptism, Confirmation, Holy Communion |
| Tithe / Offering / Special offering / Donation | Giving types |
| Archdeaconry | Administrative grouping above parish level |
