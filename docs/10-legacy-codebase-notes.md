# 10 — Legacy Codebase Notes

Repo: https://github.com/CeaserTA/St-Johns (Laravel 12, PHP 8.2+, MySQL, Blade + Tailwind 4 + Alpine, Vite, Breeze auth, Pest). Reviewed 21 Dec 2026. **Treat as a reference, not a base.** The decision to restart is sound: the prototype accumulated patches and mixed concerns.

## 1. What it contains

**Models:** Member, User, Event (announcements merged in), EventRegistration, Service, ServiceRegistration, Giving, Group, Announcement (legacy), Notification.
**Controllers:** Member, Profile, Event(+Admin), EventRegistration, Service(+Admin), ServiceRegistration, Giving, Group(+Admin, GroupJoin), Notification, QRCode, Search, Subscription(+Admin), Admin/Member, Admin/Profile, Home, Payment.
**Services:** `MailerLiteService`, `NotificationService`. **Mail:** `GivingReceiptMail`, `ServiceRegistrationReceipt`. **Notifications:** MemberJoinedGroup, NewAccountCreated, NewGivingSubmitted, NewMemberRegistered, ServicePaymentSubmitted, ServiceRegistrationCreated. **Policy:** `GivingPolicy`. **Middleware:** admin (checks `users.role === 'admin'`).
**Views:** public (`index`, `events`, `services`, `give`, `dashboard`…), `admin/*` dashboards (members, events, services, groups, givings, notifications, qr-codes, subscribers, profile), mail templates, modals (`login-modal`, `member-modals`, `quick-account-modal`).
**Migrations:** ~35, many corrective (rename columns, merge announcements into events, add status to group pivot, add pricing/payment fields).
**Tests:** Pest feature/unit tests, strongest around notifications, newsletter, profile and account linking; no giving- or registration-flow-specific tests were visible. Also a few `.md` "test" notes and manual scripts.
**Design file:** `design/dashbord.pen` (Pencil design of the old dashboard).

## 2. Business logic worth re-implementing (concepts, not code)

| Concept | Legacy behaviour | Keep? |
|---------|------------------|-------|
| Member ↔ User | Optional 1:1; a member can exist without an account; quick account creation for existing members | ✅ (add verification before linking) |
| Member profile accessors | Age from DOB, formatted join date, default avatar, yearly totals (tithes/offerings/donations) | ✅ |
| Giving statuses | pending → completed / failed / cancelled; `confirmed_by`, receipt number on completion; scopes for current month/year | ✅ |
| Giving guests | Guest name/email/phone allowed | ✅ |
| Receipt emailing | `receipt_sent` flag + resend | ✅ |
| Group join approval | Pivot `status` pending/approved/rejected with `approved_by/at` | ✅ |
| Events | `type` event/announcement, pin, active, expiry, view count, `created_by`, slug generation | ✅ |
| Service registrations | Guest or member; payment status pending/paid/failed/refunded; receipt number; approve/reject payment | ✅ |
| Notifications | DB notifications for 5 event types; unread count API; bulk ops | ✅ |
| Newsletter | MailerLite subscribe/unsubscribe, throttled endpoints, member flag + timestamp | ✅ (update API) |
| QR | Member/event/giving/custom | ✅ (improve) |
| Cell group enum | `members.cell` ∈ north/east/south/west | ✅ Keep the four cells, stored in a table |

## 3. Problems found (don't repeat)

1. **Public endpoint exposing members:** `GET /api/recent-members` (labelled "for testing") returned recent members' name, email and profile image with **no authentication**. → No test/debug endpoints; every member-data route authenticated.
2. **Member-management routes guarded only by `auth`:** `/members`, `/members/{member}`, `/members/{member}/edit` (PUT) and `DELETE /members/{member}` sit in a group commented "so only admins can view/manage members", but the middleware is just `auth`, and no `authorize()`/policy call was found in those controller methods. Any logged-in member account may therefore have been able to view, edit or delete other members (verify before reusing anything). Also a `/debug-info` route (auth-only) returns recent member records. → Default-deny permissions + policy tests for every role (`05`).
3. **Debug/test scripts committed at repo root:** `check-bucket.php`, `check-images.php`, `debug-supabase.php`, `test-*.php`, `debug-upload.html`, `verify-migration.php`, plus a `test-image-upload` view. → Use proper tests and a local-only script; keep root clean.
4. **Test routes in `routes/web.php`** (`/test-mailerlite`, `/test-supabase`, `/test-image-upload`, `/debug-info`) behind `auth` only (any logged-in user could trigger it). → Remove; test with unit tests + fakes.
5. **Inline JavaScript in Blade** (modals, charts, payment logic) — the repo's own `CODE_ORGANIZATION_IMPROVEMENTS.md` flags this as critical. → Typed React components.
6. **Coarse roles:** single `role` string compared in middleware. → Roles and permissions (`05`).
7. **Half-removed features:** routes contain a comment such as "Group join endpoints removed — group management deleted per request" while admin group routes and controllers still exist; both `Announcement` and `Event` models exist after the merge. → Decide scope up front (`04`), no dead code.
8. **Schema drift:** ~35 incremental migrations incl. renames (`maritalStatus`→snake_case, `price`→`fee`), column removals. → Clean, consolidated migrations.
9. **Unsubscribe by email in URL** (`/unsubscribe/{email}`) leaks/permits enumeration. → Signed token.
10. **QR download route public by filename** + cleanup endpoint under admin. → Authenticated, scheduled cleanup.
11. **MailerLite API:** targets legacy v2 base URL. → Verify current API.
12. **Money as `decimal(10,2)`** caps at 99,999,999.99 (fine for UGX gifts but tight for aggregates) and no currency helper. → `decimal(14,2)` + Money helper.
13. **No audit log;** givings could be confirmed without separation of duties. → `audit_logs`, dual-control rule.
14. **Mixed concerns in controllers** (stats, exports, QR, search in the same controllers). → Actions/Services.
15. **Image URL handling** spread across model accessors with Supabase assumptions. → One `Storage`/`Media` service.

## 4. Assets & content to harvest from the repo
- Admin dashboard layout ideas (sidebar, notification bell, stat cards, Chart.js usage).
- Mail template copy (`mails/giving_receipt`, `service_registration_receipt`).
- Seeders (`AdminSeeder`, `EventsSeeder`, `MembersTableSeeder`, `GivingsTableSeeder`) for factory ideas — **do not reuse real data**.
- `NotificationFrontendGuidelines.md` for notification UX notes.
- The README (installation + modules overview) — now superseded by these docs.

## 5. Agent guidance
Before implementing a module, skim the matching legacy controller/model to understand intent, then implement fresh to the spec in `04`. If legacy behaviour contradicts `04`, `04` wins; log notable divergences in `12`.
