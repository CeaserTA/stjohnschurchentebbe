# 07 — Database Schema (PostgreSQL + Prisma)

The canonical, validated schema lives in [`reference/schema.prisma`](reference/schema.prisma) and is reproduced below. In the repo it goes to `packages/db/prisma/schema.prisma`. It improves on the legacy MySQL schema (~35 patch migrations): **write clean consolidated migrations**, do not replay legacy history. Legacy mapping is in `10`.

## 1. Modelling rules

- **IDs:** `cuid()` strings (unguessable, safe in URLs). Public pages still use **slugs**; admin uses IDs. Human-readable numbers (`memberNumber`, `receiptNumber`) are generated from the `Counter` table inside a transaction.
- **Enums:** Prisma enums for closed sets (status, method, type). Adding a value = a migration; keep sets small and stable.
- **Money:** `Decimal(14,2)` + `currency` (ISO 4217, default `UGX`). Serialised as strings. UGX is shown without decimals.
- **Soft delete:** `deletedAt` (+ `deletedReason` for members) on Member, Giving, Event, Post. A Prisma client extension hides soft-deleted rows by default; admin "trash" views opt in.
- **Phones:** stored E.164 (`+256…`). Uniqueness for members is enforced in the service layer (Q-04) because households may share a number; a DB index supports lookups. Event guest duplicate detection uses `@@unique([eventId, guestPhone])`.
- **Partial unique index (FIN-13):** Prisma can't express it — add in a raw-SQL migration:
  `CREATE UNIQUE INDEX giving_unique_completed_ref ON "Giving" ("paymentProvider","transactionReference") WHERE status = 'COMPLETED' AND "transactionReference" IS NOT NULL;`
- **Audit:** every privileged write also inserts an `AuditLog` row in the same transaction.
- **Permissions:** `Role.permissions` is a `String[]` of keys defined in `packages/shared` (see `05`), so adding a permission needs no schema change.
- **Notifications:** one `Notification` row addressed by `requiredPermission`; per-user read/delete state in `NotificationState`.
- **Indexes:** every filter/sort column on list screens is indexed; add more after profiling.

## 2. Entity overview

```
User 1─0..1 Member                       Member *─* CellGroup  (CellGroupMember: status)
User *─* Role (UserRole)                 Member *─* Ministry   (MinistryMember: status)
User 1─* Session / AuditLog              Member 1─* MemberSacrament
User 1─* Event (createdBy)               Member 1─* Giving ─0..1 GivingFund
User *─* CellGroup/Ministry (leaders)    Member 1─* EventRegistration ─ Event
CellGroup 1─* Member                     Member 1─* ServiceRegistration ─ Service
Notification 1─* NotificationState       Content: Post, Sermon, ProgrammeItem, TeamMember, Sacrament,
                                          Faq, GalleryAlbum/Image, Page, MediaAsset, Setting
```

## 3. Seed data (idempotent, `packages/db/seed`)
- Roles & permissions (`05`)
- 28 ministries (`02` §7)
- 4 cells: North, East, South, West
- Programme items (`02` §5)
- Giving accounts (`02` §6) and funds (pending Q-09)
- Services: Confirmation class, Baptism request, Holy Matrimony enquiry, Church magazine (UGX 20,000)
- Settings (contacts, hours, socials)
- Content from `content/` (Phase 2 import: posts, sermons, team, FAQs, gallery)
- Demo members/givings **only in local/staging** via a factory seeder; never in production.

## 4. Schema (`schema.prisma`)

```prisma
// St. John's Parish Church, Entebbe — reference Prisma schema (PostgreSQL)
// Location in the repo: packages/db/prisma/schema.prisma
// This is the starting point; refine during Phase 2 (P2-02) once open questions Q-04 is answered.

// Prisma 7 style: the connection URL lives in packages/db/prisma.config.ts (not in this file),
// and the client is generated into the repo (packages/db/generated). Check the current Prisma docs when scaffolding.
generator client {
  provider = "prisma-client"
  output   = "../generated"
}

datasource db {
  provider = "postgresql"
}

// ───────────────────────── Enums ─────────────────────────

enum Gender {
  MALE
  FEMALE
}

enum MaritalStatus {
  SINGLE
  MARRIED
  DIVORCED
  WIDOWED
}

enum MemberStatus {
  PENDING
  ACTIVE
  INACTIVE
  TRANSFERRED
  DECEASED
}

enum RegistrationSource {
  WEB
  QR
  OFFICE
  IMPORT
}

enum SacramentType {
  BAPTISM
  CONFIRMATION
  HOLY_COMMUNION
  MARRIAGE
}

enum JoinStatus {
  PENDING
  APPROVED
  REJECTED
}

enum MinistryCategory {
  LEADERSHIP
  DEPARTMENT
  FELLOWSHIP
}

enum EventType {
  EVENT
  ANNOUNCEMENT
}

enum EventRegistrationStatus {
  REGISTERED
  CANCELLED
  ATTENDED
}

enum PaymentStatus {
  PENDING
  PAID
  FAILED
  REFUNDED
}

enum GivingType {
  TITHE
  OFFERING
  DONATION
  SPECIAL_OFFERING
  HARVEST
}

enum GivingStatus {
  PENDING
  COMPLETED
  FAILED
  CANCELLED
}

enum PaymentMethod {
  CASH
  MOBILE_MONEY
  BANK_TRANSFER
  CARD
  CHEQUE
}

enum PostStatus {
  DRAFT
  SCHEDULED
  PUBLISHED
}

enum PrayerRequestStatus {
  NEW
  PRAYED
  CLOSED
}

enum SubscriberStatus {
  ACTIVE
  UNSUBSCRIBED
}

enum QrType {
  MEMBER_REGISTRATION
  EVENT
  GIVING
  CUSTOM
}

// ───────────────────────── Access ─────────────────────────

model User {
  id              String    @id @default(cuid())
  name            String
  email           String?   @unique
  phone           String?   @unique // E.164
  passwordHash    String
  emailVerifiedAt DateTime?
  phoneVerifiedAt DateTime?
  profileImage    String?
  isActive        Boolean   @default(true)
  lastLoginAt     DateTime?
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt

  member               Member?
  roles                UserRole[]
  sessions             Session[]
  auditLogs            AuditLog[]
  eventsCreated        Event[]                @relation("EventCreator")
  notificationStates   NotificationState[]
  cellGroupLeaderships CellGroupLeader[]
  ministryLeaderships  MinistryLeader[]
}

model Role {
  id          String     @id @default(cuid())
  key         String     @unique // super_admin, admin, secretary, treasurer, editor, leader, member
  name        String
  description String?
  permissions String[] // permission keys defined in packages/shared (e.g. "members.read")
  isSystem    Boolean    @default(true)
  users       UserRole[]
}

model UserRole {
  userId String
  roleId String
  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)
  role   Role   @relation(fields: [roleId], references: [id], onDelete: Cascade)

  @@id([userId, roleId])
}

// Refresh-token sessions (store only a hash of the token)
model Session {
  id               String    @id @default(cuid())
  userId           String
  refreshTokenHash String    @unique
  userAgent        String?
  ip               String?
  expiresAt        DateTime
  revokedAt        DateTime?
  createdAt        DateTime  @default(now())
  user             User      @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
}

// One-time tokens: password reset, email/phone verification, member account claim, unsubscribe
model VerificationToken {
  id         String    @id @default(cuid())
  purpose    String // PASSWORD_RESET | VERIFY_EMAIL | VERIFY_PHONE | CLAIM_MEMBER | UNSUBSCRIBE
  identifier String // email or phone or subscriber id
  tokenHash  String    @unique
  expiresAt  DateTime
  usedAt     DateTime?
  createdAt  DateTime  @default(now())

  @@index([identifier, purpose])
}

model AuditLog {
  id            String   @id @default(cuid())
  userId        String?
  action        String // e.g. "giving.confirm", "member.update"
  auditableType String
  auditableId   String
  oldValues     Json?
  newValues     Json?
  ip            String?
  userAgent     String?
  createdAt     DateTime @default(now())
  user          User?    @relation(fields: [userId], references: [id], onDelete: SetNull)

  @@index([auditableType, auditableId])
  @@index([userId, createdAt])
}

// ───────────────────────── People ─────────────────────────

model Member {
  id                    String             @id @default(cuid())
  memberNumber          String             @unique // SJE-YYYY-NNNNNN
  userId                String?            @unique
  fullName              String
  dateOfBirth           DateTime           @db.Date
  gender                Gender
  maritalStatus         MaritalStatus
  phone                 String // E.164; uniqueness rule per Q-04 (enforced in service, indexed here)
  email                 String?            @unique
  address               String?
  cellGroupId           String?
  dateJoined            DateTime           @db.Date
  status                MemberStatus       @default(PENDING)
  profileImage          String?
  newsletterSubscribed  Boolean            @default(false)
  newsletterSubscribedAt DateTime?
  consentGivenAt        DateTime
  consentVersion        String
  registeredVia         RegistrationSource @default(WEB)
  createdById           String?
  notes                 String? // restricted
  createdAt             DateTime           @default(now())
  updatedAt             DateTime           @updatedAt
  deletedAt             DateTime?
  deletedReason         String?

  user                 User?                @relation(fields: [userId], references: [id], onDelete: SetNull)
  cellGroup            CellGroup?           @relation("CellGroupResidents", fields: [cellGroupId], references: [id], onDelete: SetNull)
  sacraments           MemberSacrament[]
  cellGroupMemberships CellGroupMember[]
  ministryMemberships  MinistryMember[]
  givings              Giving[]
  eventRegistrations   EventRegistration[]
  serviceRegistrations ServiceRegistration[]

  @@index([phone])
  @@index([status])
  @@index([fullName])
  @@index([deletedAt])
}

model MemberSacrament {
  id       String        @id @default(cuid())
  memberId String
  type     SacramentType
  year     Int?
  place    String?
  verified Boolean       @default(false)
  member   Member        @relation(fields: [memberId], references: [id], onDelete: Cascade)

  @@unique([memberId, type])
}

// ───────────────────────── Cell groups, ministries ─────────────────────────

model CellGroup {
  id          String    @id @default(cuid())
  name        String
  slug        String    @unique
  description String?
  meetingDay  String?
  meetingTime String?
  location    String?
  imageUrl    String?
  icon        String?
  category    String?
  isActive    Boolean   @default(true)
  sortOrder   Int       @default(0)
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  residents Member[]          @relation("CellGroupResidents")
  members   CellGroupMember[]
  leaders   CellGroupLeader[]
}

model CellGroupMember {
  cellGroupId String
  memberId    String
  status      JoinStatus @default(PENDING)
  approvedById String?
  approvedAt  DateTime?
  createdAt   DateTime   @default(now())
  cellGroup   CellGroup  @relation(fields: [cellGroupId], references: [id], onDelete: Cascade)
  member      Member     @relation(fields: [memberId], references: [id], onDelete: Cascade)

  @@id([cellGroupId, memberId])
  @@index([status])
}

model CellGroupLeader {
  cellGroupId String
  userId      String
  cellGroup   CellGroup @relation(fields: [cellGroupId], references: [id], onDelete: Cascade)
  user        User      @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@id([cellGroupId, userId])
}

model Ministry {
  id          String           @id @default(cuid())
  name        String
  slug        String           @unique
  tagline     String?
  description String?
  category    MinistryCategory
  isJoinable  Boolean          @default(false)
  meetingInfo String?
  image       String?
  sortOrder   Int              @default(0)
  isActive    Boolean          @default(true)
  createdAt   DateTime         @default(now())
  updatedAt   DateTime         @updatedAt

  members MinistryMember[]
  leaders MinistryLeader[]

  @@index([category, sortOrder])
}

model MinistryMember {
  ministryId   String
  memberId     String
  status       JoinStatus @default(PENDING)
  approvedById String?
  approvedAt   DateTime?
  createdAt    DateTime   @default(now())
  ministry     Ministry   @relation(fields: [ministryId], references: [id], onDelete: Cascade)
  member       Member     @relation(fields: [memberId], references: [id], onDelete: Cascade)

  @@id([ministryId, memberId])
}

model MinistryLeader {
  ministryId String
  userId     String
  ministry   Ministry @relation(fields: [ministryId], references: [id], onDelete: Cascade)
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@id([ministryId, userId])
}

// ───────────────────────── Events & services ─────────────────────────

// Announcements are events with type = ANNOUNCEMENT (as in the legacy system)
model Event {
  id                    String    @id @default(cuid())
  title                 String
  slug                  String    @unique
  type                  EventType @default(EVENT)
  category              String?
  summary               String?
  content               String? // sanitised HTML
  location              String?
  startsAt              DateTime?
  endsAt                DateTime?
  expiresAt             DateTime?
  image                 String?
  isPinned              Boolean   @default(false)
  isActive              Boolean   @default(true)
  registrationRequired  Boolean   @default(false)
  registrationClosesAt  DateTime?
  capacity              Int?
  viewCount             Int       @default(0)
  createdById           String?
  createdAt             DateTime  @default(now())
  updatedAt             DateTime  @updatedAt
  deletedAt             DateTime?

  createdBy     User?               @relation("EventCreator", fields: [createdById], references: [id], onDelete: SetNull)
  registrations EventRegistration[]

  @@index([isActive, startsAt])
  @@index([isPinned])
}

model EventRegistration {
  id             String                  @id @default(cuid())
  eventId        String
  memberId       String?
  guestFirstName String?
  guestLastName  String?
  guestEmail     String?
  guestPhone     String? // normalised E.164 — used for duplicate detection
  status         EventRegistrationStatus @default(REGISTERED)
  answers        Json?
  createdAt      DateTime                @default(now())
  event          Event                   @relation(fields: [eventId], references: [id], onDelete: Cascade)
  member         Member?                 @relation(fields: [memberId], references: [id], onDelete: SetNull)

  @@unique([eventId, memberId])
  @@unique([eventId, guestPhone])
}

model Service {
  id            String   @id @default(cuid())
  name          String
  slug          String   @unique
  description   String?
  schedule      String?
  contactPerson String?
  contactPhone  String?
  fee           Decimal? @db.Decimal(14, 2)
  isFree        Boolean  @default(true)
  currency      String   @default("UGX") @db.Char(3)
  isActive      Boolean  @default(true)
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  registrations ServiceRegistration[]
}

model ServiceRegistration {
  id                   String        @id @default(cuid())
  serviceId            String
  memberId             String?
  guestFullName        String?
  guestEmail           String?
  guestPhone           String?
  guestAddress         String?
  amountDue            Decimal?      @db.Decimal(14, 2)
  amountPaid           Decimal?      @db.Decimal(14, 2)
  paymentStatus        PaymentStatus @default(PENDING)
  paymentMethod        PaymentMethod?
  transactionReference String?
  proofPath            String? // private storage key
  paidAt               DateTime?
  paymentNotes         String?
  receiptNumber        String?       @unique
  approvedById         String?
  approvedAt           DateTime?
  createdAt            DateTime      @default(now())
  service              Service       @relation(fields: [serviceId], references: [id], onDelete: Cascade)
  member               Member?       @relation(fields: [memberId], references: [id], onDelete: SetNull)

  @@index([paymentStatus])
}

// ───────────────────────── Giving ─────────────────────────

model GivingFund {
  id          String   @id @default(cuid())
  name        String   @unique
  slug        String   @unique
  description String?
  isActive    Boolean  @default(true)
  givings     Giving[]
}

// Editable "ways to give" shown on the public Give page (seeded from docs/02 §6)
model GivingAccount {
  id                String   @id @default(cuid())
  label             String
  method            PaymentMethod // MOBILE_MONEY or BANK_TRANSFER
  provider          String // FlexiPay | Airtel Money | MTN MoMo Pay | Stanbic Bank | Equity Bank
  codeOrAccount     String
  accountName       String?
  dialCode          String?
  currency          String   @default("UGX") @db.Char(3)
  purpose           String?
  isVisible         Boolean  @default(true)
  sortOrder         Int      @default(0)
}

model Giving {
  id                   String         @id @default(cuid())
  memberId             String?
  guestName            String?
  guestEmail           String?
  guestPhone           String?
  givingType           GivingType     @default(OFFERING)
  fundId               String?
  amount               Decimal        @db.Decimal(14, 2)
  currency             String         @default("UGX") @db.Char(3)
  paymentMethod        PaymentMethod
  paymentProvider      String?
  paymentAccount       String? // payer phone/account — mask in UI
  transactionReference String?
  status               GivingStatus   @default(PENDING)
  paymentDate          DateTime
  recordedById         String? // office-entered gifts
  confirmedById        String?
  confirmedAt          DateTime?
  failureReason        String?
  receiptNumber        String?        @unique // RCT-YYYY-NNNNNN, generated on confirm
  receiptSentAt        DateTime?
  processingFee        Decimal?       @db.Decimal(14, 2)
  netAmount            Decimal?       @db.Decimal(14, 2)
  notes                String?
  ip                   String?
  userAgent            String?
  metadata             Json?
  createdAt            DateTime       @default(now())
  updatedAt            DateTime       @updatedAt
  deletedAt            DateTime?

  member Member?      @relation(fields: [memberId], references: [id], onDelete: SetNull)
  fund   GivingFund?  @relation(fields: [fundId], references: [id], onDelete: SetNull)

  @@index([status])
  @@index([memberId, paymentDate])
  @@index([givingType])
  @@index([paymentDate])
  // Partial unique index (provider + reference where COMPLETED) is added by raw SQL in a migration (FIN-13).
}

// Locked counters for human-readable numbers: key = "receipt:2026", "member:2026"
model Counter {
  key   String @id
  value Int    @default(0)
}

// ───────────────────────── Content ─────────────────────────

model MediaAsset {
  id         String   @id @default(cuid())
  storageKey String   @unique
  mimeType   String
  width      Int?
  height     Int?
  sizeBytes  Int
  alt        String?
  isPrivate  Boolean  @default(false)
  variants   Json? // { "480": "key", "960": "key", "1600": "key" }
  uploadedBy String?
  createdAt  DateTime @default(now())
}

model Post {
  id          String     @id @default(cuid())
  title       String
  slug        String     @unique
  excerpt     String?
  body        String // sanitised HTML
  image       String?
  authorName  String?
  status      PostStatus @default(DRAFT)
  publishedAt DateTime?
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt
  deletedAt   DateTime?

  @@index([status, publishedAt])
}

model Sermon {
  id          String   @id @default(cuid())
  title       String
  slug        String   @unique
  preachedOn  DateTime @db.Date
  speaker     String?
  scripture   String?
  series      String?
  youtubeUrl  String?
  thumbnail   String?
  summary     String?
  isPublished Boolean  @default(true)

  @@index([isPublished, preachedOn])
}

model ProgrammeItem {
  id        String   @id @default(cuid())
  dayOfWeek Int // 0 = Sunday … 6 = Saturday
  startsAt  String // "07:00"
  endsAt    String?
  title     String
  audience  String?
  language  String? // e.g. Lugbara
  location  String?
  notes     String?
  sortOrder Int      @default(0)
  isActive  Boolean  @default(true)

  @@index([dayOfWeek, sortOrder])
}

model TeamMember {
  id        String  @id @default(cuid())
  name      String
  role      String
  bio       String?
  photo     String?
  sortOrder Int     @default(0)
  isVisible Boolean @default(true)
}

model Sacrament {
  id           String  @id @default(cuid())
  name         String
  slug         String  @unique
  summary      String?
  body         String?
  requirements String?
  contactInfo  String?
  sortOrder    Int     @default(0)
}

model Faq {
  id        String @id @default(cuid())
  question  String
  answer    String
  topic     String?
  sortOrder Int    @default(0)
}

model GalleryAlbum {
  id        String         @id @default(cuid())
  title     String
  slug      String         @unique
  cover     String?
  sortOrder Int            @default(0)
  images    GalleryImage[]
}

model GalleryImage {
  id        String       @id @default(cuid())
  albumId   String
  path      String
  caption   String?
  alt       String
  sortOrder Int          @default(0)
  album     GalleryAlbum @relation(fields: [albumId], references: [id], onDelete: Cascade)
}

model Page {
  id    String @id @default(cuid())
  slug  String @unique // about, history, privacy, terms
  title String
  body  String
}

model Setting {
  key       String   @id
  value     Json
  group     String?
  updatedAt DateTime @updatedAt
}

model ContactMessage {
  id          String    @id @default(cuid())
  name        String
  phone       String?
  email       String?
  message     String
  handledById String?
  handledAt   DateTime?
  createdAt   DateTime  @default(now())
}

model PrayerRequest {
  id          String              @id @default(cuid())
  name        String?
  phone       String?
  email       String?
  request     String
  isPrivate   Boolean             @default(true)
  status      PrayerRequestStatus @default(NEW)
  handledById String?
  createdAt   DateTime            @default(now())
}

model NewsletterSubscriber {
  id             String           @id @default(cuid())
  email          String           @unique
  name           String?
  source         String? // footer | registration | profile | admin
  status         SubscriberStatus @default(ACTIVE)
  mailerliteId   String?
  subscribedAt   DateTime         @default(now())
  unsubscribedAt DateTime?
}

// ───────────────────────── System ─────────────────────────

// A notification is addressed to everyone holding `requiredPermission`; read/deleted state is per user.
model Notification {
  id                 String              @id @default(cuid())
  type               String // member.registered, giving.submitted, service.payment_submitted, group.join_requested, prayer.received, contact.received
  title              String
  body               String?
  link               String?
  requiredPermission String
  data               Json?
  createdAt          DateTime            @default(now())
  states             NotificationState[]

  @@index([requiredPermission, createdAt])
}

model NotificationState {
  notificationId String
  userId         String
  readAt         DateTime?
  deletedAt      DateTime?
  notification   Notification @relation(fields: [notificationId], references: [id], onDelete: Cascade)
  user           User         @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@id([notificationId, userId])
}

model QrCode {
  id        String   @id @default(cuid())
  type      QrType
  label     String
  targetUrl String
  createdBy String?
  createdAt DateTime @default(now())
}

model Redirect {
  id         String @id @default(cuid())
  fromPath   String @unique
  toPath     String
  statusCode Int    @default(301)
}
```
