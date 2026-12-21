import { z } from "zod";

export const GenderSchema = z.enum(["MALE", "FEMALE"]);
export type Gender = z.infer<typeof GenderSchema>;

export const MaritalStatusSchema = z.enum(["SINGLE", "MARRIED", "DIVORCED", "WIDOWED"]);
export type MaritalStatus = z.infer<typeof MaritalStatusSchema>;

export const MemberStatusSchema = z.enum([
  "PENDING",
  "ACTIVE",
  "INACTIVE",
  "TRANSFERRED",
  "DECEASED",
]);
export type MemberStatus = z.infer<typeof MemberStatusSchema>;

export const RegistrationSourceSchema = z.enum(["WEB", "QR", "OFFICE", "IMPORT"]);
export type RegistrationSource = z.infer<typeof RegistrationSourceSchema>;

export const SacramentTypeSchema = z.enum([
  "BAPTISM",
  "CONFIRMATION",
  "HOLY_COMMUNION",
  "MARRIAGE",
]);
export type SacramentType = z.infer<typeof SacramentTypeSchema>;

export const JoinStatusSchema = z.enum(["PENDING", "APPROVED", "REJECTED"]);
export type JoinStatus = z.infer<typeof JoinStatusSchema>;

export const MinistryCategorySchema = z.enum(["LEADERSHIP", "DEPARTMENT", "FELLOWSHIP"]);
export type MinistryCategory = z.infer<typeof MinistryCategorySchema>;

export const EventTypeSchema = z.enum(["EVENT", "ANNOUNCEMENT"]);
export type EventType = z.infer<typeof EventTypeSchema>;

export const EventRegistrationStatusSchema = z.enum(["REGISTERED", "CANCELLED", "ATTENDED"]);
export type EventRegistrationStatus = z.infer<typeof EventRegistrationStatusSchema>;

export const PaymentStatusSchema = z.enum(["PENDING", "PAID", "FAILED", "REFUNDED"]);
export type PaymentStatus = z.infer<typeof PaymentStatusSchema>;

export const GivingTypeSchema = z.enum([
  "TITHE",
  "OFFERING",
  "DONATION",
  "SPECIAL_OFFERING",
  "HARVEST",
]);
export type GivingType = z.infer<typeof GivingTypeSchema>;

export const GivingStatusSchema = z.enum(["PENDING", "COMPLETED", "FAILED", "CANCELLED"]);
export type GivingStatus = z.infer<typeof GivingStatusSchema>;

export const PaymentMethodSchema = z.enum([
  "CASH",
  "MOBILE_MONEY",
  "BANK_TRANSFER",
  "CARD",
  "CHEQUE",
]);
export type PaymentMethod = z.infer<typeof PaymentMethodSchema>;

export const PostStatusSchema = z.enum(["DRAFT", "SCHEDULED", "PUBLISHED"]);
export type PostStatus = z.infer<typeof PostStatusSchema>;

export const PrayerRequestStatusSchema = z.enum(["NEW", "PRAYED", "CLOSED"]);
export type PrayerRequestStatus = z.infer<typeof PrayerRequestStatusSchema>;

export const SubscriberStatusSchema = z.enum(["ACTIVE", "UNSUBSCRIBED"]);
export type SubscriberStatus = z.infer<typeof SubscriberStatusSchema>;

export const QrTypeSchema = z.enum(["MEMBER_REGISTRATION", "EVENT", "GIVING", "CUSTOM"]);
export type QrType = z.infer<typeof QrTypeSchema>;

export const CurrencySchema = z.enum(["UGX", "USD"]);
export type Currency = z.infer<typeof CurrencySchema>;
