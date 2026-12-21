import { z } from "zod";
import { GenderSchema, MaritalStatusSchema } from "../enums";
import { isValidPhone, normalizePhone } from "../utils/phone";

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Returns YYYY-MM-DD in Africa/Kampala timezone for date-not-in-future checks. */
export function getTodayKampalaIso(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Kampala",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);

  const year = parts.find((p) => p.type === "year")?.value ?? "2026";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

export const NormalizedPhoneSchema = z
  .string()
  .trim()
  .min(1, "Enter your phone number.")
  .refine((val) => isValidPhone(val), {
    message: "Enter a valid Ugandan phone number (for example, 0755 094626 or +256 755 094626).",
  })
  .transform((val) => normalizePhone(val));

export const OptionalEmailSchema = z
  .string()
  .trim()
  .refine((val) => val === "" || z.string().email().safeParse(val).success, {
    message: "Enter a valid email address.",
  });

export const ContactFormSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(120, "Name is too long."),
  phone: NormalizedPhoneSchema,
  email: z.string().trim().email("Enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(10, "Please write a short message (at least 10 characters).")
    .max(2000, "Message is too long (maximum 2,000 characters)."),
  website: z.string().max(0, "Spam check failed.").optional(),
});
export type ContactFormInput = z.infer<typeof ContactFormSchema>;

export const PrayerRequestSchema = z.object({
  name: z.string().trim().max(120, "Name is too long.").optional().default(""),
  request: z
    .string()
    .trim()
    .min(5, "Share what we can pray for.")
    .max(2000, "Prayer request is too long (maximum 2,000 characters)."),
  isPrivate: z.boolean().default(false),
  website: z.string().max(0, "Spam check failed.").optional(),
});
export type PrayerRequestInput = z.infer<typeof PrayerRequestSchema>;

export const EventRegistrationSchema = z.object({
  eventSlug: z.string().trim().min(1),
  fullName: z.string().trim().min(2, "Enter your full name.").max(120, "Name is too long."),
  phone: NormalizedPhoneSchema,
  email: OptionalEmailSchema.optional().default(""),
  notes: z.string().trim().max(500, "Notes are too long.").optional().default(""),
  website: z.string().max(0, "Spam check failed.").optional(),
});
export type EventRegistrationInput = z.infer<typeof EventRegistrationSchema>;

export const CellSlugSchema = z.enum(["north", "east", "south", "west"], {
  message: "Choose your parish cell.",
});
export type CellSlug = z.infer<typeof CellSlugSchema>;

export const MemberRegistrationStep1Schema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(120, "Name is too long."),
  dateOfBirth: z
    .string()
    .trim()
    .regex(ISO_DATE_RE, "Enter your date of birth.")
    .refine((val) => val <= getTodayKampalaIso(), {
      message: "Date of birth cannot be in the future.",
    }),
  gender: GenderSchema,
  maritalStatus: MaritalStatusSchema,
});

export const MemberRegistrationStep2Schema = z.object({
  phone: NormalizedPhoneSchema,
  email: OptionalEmailSchema.default(""),
  residentialAddress: z.string().trim().max(240, "Address is too long.").default(""),
});

export const MemberRegistrationStep3Schema = z.object({
  dateJoined: z
    .string()
    .trim()
    .regex(ISO_DATE_RE, "Enter the date you joined St. John's.")
    .refine((val) => val <= getTodayKampalaIso(), {
      message: "Date joined cannot be in the future.",
    }),
  cellGroup: CellSlugSchema,
});

export const MemberRegistrationBaseSchema = z.object({
  fullName: MemberRegistrationStep1Schema.shape.fullName,
  dateOfBirth: MemberRegistrationStep1Schema.shape.dateOfBirth,
  gender: MemberRegistrationStep1Schema.shape.gender,
  maritalStatus: MemberRegistrationStep1Schema.shape.maritalStatus,
  phone: MemberRegistrationStep2Schema.shape.phone,
  email: MemberRegistrationStep2Schema.shape.email,
  residentialAddress: MemberRegistrationStep2Schema.shape.residentialAddress,
  dateJoined: MemberRegistrationStep3Schema.shape.dateJoined,
  cellGroup: MemberRegistrationStep3Schema.shape.cellGroup,
  ministryInterest: z.string().trim().max(120).optional().default(""),
  source: z.enum(["WEB", "QR"]).optional().default("WEB"),
  createAccount: z.boolean().default(false),
  password: z.string().optional().default(""),
  confirmPassword: z.string().optional().default(""),
  newsletter: z.boolean().default(false),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please confirm your consent so we can keep your membership record.",
  }),
  website: z.string().max(0, "Spam check failed.").optional(),
});

export const MemberRegistrationSchema = MemberRegistrationBaseSchema.superRefine((data, ctx) => {
  if (data.dateJoined && data.dateOfBirth && data.dateJoined < data.dateOfBirth) {
    ctx.addIssue({
      code: "custom",
      path: ["dateJoined"],
      message: "Date joined cannot be earlier than your date of birth.",
    });
  }

  if (data.createAccount) {
    if (!data.email || data.email.trim() === "") {
      ctx.addIssue({
        code: "custom",
        path: ["email"],
        message: "An email address is required if you choose to create a login account.",
      });
    }
    if (!data.password || data.password.length < 8) {
      ctx.addIssue({
        code: "custom",
        path: ["password"],
        message: "Password must be at least 8 characters.",
      });
    }
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Passwords do not match.",
      });
    }
  }
});

export type MemberRegistrationInput = z.infer<typeof MemberRegistrationSchema>;
