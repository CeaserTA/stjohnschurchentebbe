# 05 — Roles & Permissions

The legacy system had only `user` and `admin`. A church needs finer control — especially so that **only finance roles see giving data** and ministry leaders only see their own groups. **[PROPOSED]** Roles and permission keys live in the database and `packages/shared`, enforced by NestJS guards.

## 1. Actors

| Actor | Authenticated | Description |
|-------|---------------|-------------|
| **Guest** | No | Anyone on the site. May register for events/classes, give, submit prayer request, subscribe, contact — by supplying name + phone (email optional). |
| **Member** | Optional | A person with a member record. May have a linked login account (optional per legacy design: `users.id ↔ members.user_id`, 1:1). Registration does not require creating an account (important for people who only have a phone). |
| **Ministry/Group leader** | Yes | Member who leads a ministry or cell group/zone. |
| **Content editor** | Yes | Communication & Publicity team. |
| **Secretary / Parish office** | Yes | Day-to-day member and registration admin. |
| **Treasurer / Finance** | Yes | Giving verification, receipts, reports. |
| **Admin** | Yes | Full operational control (except destructive system settings). |
| **Super admin** | Yes | Everything incl. roles, settings, audit log. 1–2 people. |

## 2. Permission matrix

Legend: ✅ full · 👁 read-only · 🔸 scoped (own/assigned only) · ❌ none

| Capability | Guest | Member | Leader | Editor | Secretary | Treasurer | Admin | Super |
|------------|:----:|:-----:|:-----:|:-----:|:--------:|:--------:|:----:|:----:|
| View public site | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Register self as member | ✅ | – | – | – | – | – | – | – |
| Edit own profile | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Register for event/service | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Submit a gift | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| View own giving history | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Join a group (request) | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| View member list/details | ❌ | ❌ | 🔸 (own group) | ❌ | ✅ | 🔸 (name/contact only, for receipts) | ✅ | ✅ |
| Create/edit/delete members | ❌ | ❌ | ❌ | ❌ | ✅ (delete = soft) | ❌ | ✅ | ✅ |
| Approve group join requests | ❌ | ❌ | 🔸 | ❌ | ✅ | ❌ | ✅ | ✅ |
| Manage groups & ministries | ❌ | ❌ | 🔸 (own) | ❌ | ✅ | ❌ | ✅ | ✅ |
| Manage events/services & registrations | ❌ | ❌ | 🔸 | ✅ (events) | ✅ | ❌ | ✅ | ✅ |
| Manage public content (news, sermons, programme, gallery, team, FAQs) | ❌ | ❌ | ❌ | ✅ | 👁 | ❌ | ✅ | ✅ |
| View all givings | ❌ | ❌ | ❌ | ❌ | 👁 (totals only) | ✅ | ✅ | ✅ |
| Confirm/fail givings, issue receipts | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| Export finance CSV | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| Dashboard analytics | ❌ | ❌ | 🔸 | 👁 (web stats) | ✅ | 🔸 (finance cards) | ✅ | ✅ |
| Generate QR codes | ❌ | ❌ | 🔸 | ✅ | ✅ | ✅ | ✅ | ✅ |
| Manage newsletter subscribers | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ✅ | ✅ |
| View/handle notifications | ❌ | ❌ | 🔸 | 🔸 | ✅ | 🔸 (giving) | ✅ | ✅ |
| Manage users & roles | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| System settings (giving accounts, church info) | ❌ | ❌ | ❌ | ❌ | ❌ | 🔸 (giving accounts) | ✅ | ✅ |
| View audit log | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |

## 3. Rules
1. **Default deny.** Every admin route requires an explicit permission; no route relies on "is logged in".
2. **Separation of duties (giving):** a user must not confirm a giving they themselves recorded when the amount exceeds a configurable threshold **[TBC Q-10]**; store `recorded_by` and `confirmed_by` separately.
3. **Scoping:** leaders see only members of groups they lead (via `group_leaders` / `ministry_leaders`).
4. **Account ≠ member.** A login account is optional; a member may exist without one. An account links to **at most one** member.
5. **Admin accounts** require a strong password, email verification, and (Phase 8) optional 2FA. Rate-limit logins.
6. **Soft-delete + audit:** deleting a member or giving is a soft delete with a reason; every create/update/delete/confirm on members, givings and roles writes to `audit_logs` (who, what, old→new, when, IP).
7. **Guests never see other people's data.** Registration confirmation pages show only what that guest just submitted (use signed/expiring URLs or session).
