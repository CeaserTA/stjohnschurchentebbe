import { z } from "zod";
import { CurrencySchema, MinistryCategorySchema, SacramentTypeSchema } from "../enums";

export const SiteSettingsSchema = z.object({
  churchName: z.string().min(1),
  shortName: z.string().min(1),
  tagline: z.string().min(1),
  fullTagline: z.string().min(1),
  address: z.string().min(1),
  shortAddress: z.string().min(1),
  email: z.string().email(),
  phones: z.array(z.string().min(6)).min(1),
  officeHours: z.string().min(1),
  sundayHours: z.string().min(1),
  mapUrl: z.string().url(),
  mapEmbedUrl: z.string().url(),
  youtubeChannelUrl: z.string().url(),
  socials: z.object({
    youtube: z.string().url().optional(),
    facebook: z.string().url().optional(),
    instagram: z.string().url().optional(),
    x: z.string().url().optional(),
  }),
  hero: z.object({
    heading: z.string().min(1),
    lead: z.string().min(1),
    image: z.string().min(1),
    imageAlt: z.string().min(1),
  }),
  vicarWelcome: z.object({
    quote: z.string().min(1),
    shortQuote: z.string().min(1),
    author: z.string().min(1),
    role: z.string().min(1),
    scripture: z.string().min(1),
    scriptureRef: z.string().min(1),
    image: z.string().min(1),
    imageAlt: z.string().min(1),
  }),
  givingCallout: z.string().min(1),
  footerMotif: z.string().min(1),
});
export type SiteSettings = z.infer<typeof SiteSettingsSchema>;

export const SundayServiceSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  startTime: z.string().min(1),
  endTime: z.string().min(1),
  sundaySchool: z.string().nullable(),
  notes: z.string().nullable(),
});
export type SundayService = z.infer<typeof SundayServiceSchema>;

export const WeeklyScheduleItemSchema = z.object({
  id: z.string().min(1),
  day: z.string().min(1),
  title: z.string().min(1),
  time: z.string().min(1),
  audience: z.string().min(1),
});
export type WeeklyScheduleItem = z.infer<typeof WeeklyScheduleItemSchema>;

export const ProgrammeSchema = z.object({
  sundayServices: z.array(SundayServiceSchema).min(1),
  weeklySchedule: z.array(WeeklyScheduleItemSchema),
});
export type Programme = z.infer<typeof ProgrammeSchema>;

export const AnnouncementSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  dateLabel: z.string().min(1),
  date: z.string().nullable(),
  summary: z.string().min(1),
  body: z.string().min(1),
  pinned: z.boolean(),
  active: z.boolean(),
});
export type Announcement = z.infer<typeof AnnouncementSchema>;

export const MinistrySchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  category: MinistryCategorySchema,
  joinable: z.boolean(),
  tagline: z.string().min(1),
  description: z.string().optional(),
  leader: z.string().optional(),
  meetingTime: z.string().optional(),
  image: z.string().optional(),
});
export type Ministry = z.infer<typeof MinistrySchema>;

export const SacramentSchema = z.object({
  slug: z.string().min(1),
  type: SacramentTypeSchema,
  name: z.string().min(1),
  summary: z.string().min(1),
  image: z.string().min(1),
  imageAlt: z.string().min(1),
  whatItIs: z.string().min(1),
  requirements: z.array(z.string().min(1)).min(1),
  howToApply: z.string().min(1),
  contactNote: z.string().min(1),
  ctaLabel: z.string().min(1),
  ctaHref: z.string().startsWith("/"),
});
export type Sacrament = z.infer<typeof SacramentSchema>;

export const BlogPostSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  author: z.string().min(1),
  image: z.string().nullable(),
  imageAlt: z.string().nullable(),
  summary: z.string().min(1),
  body: z.string().min(1),
});
export type BlogPost = z.infer<typeof BlogPostSchema>;

export const TeamMemberSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  image: z.string().nullable(),
  bio: z.string().optional(),
});
export type TeamMember = z.infer<typeof TeamMemberSchema>;

export const FaqSchema = z.object({
  id: z.string().min(1),
  question: z.string().min(1),
  answer: z.string().min(1),
});
export type Faq = z.infer<typeof FaqSchema>;

export const SermonSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  speaker: z.string().nullable(),
  scripture: z.string().nullable(),
  series: z.string().nullable(),
  thumbnail: z.string().min(1),
  thumbnailAlt: z.string().min(1),
  youtubeUrl: z.string().url(),
  isChannelFallback: z.boolean().default(false),
});
export type Sermon = z.infer<typeof SermonSchema>;

export const ParishEventSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().nullable(),
  location: z.string().min(1),
  summary: z.string().min(1),
  status: z.enum(["upcoming", "past"]),
});
export type ParishEvent = z.infer<typeof ParishEventSchema>;

export const CellGroupSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
});
export type CellGroup = z.infer<typeof CellGroupSchema>;

export const MobileMoneyAccountSchema = z.object({
  id: z.string().min(1),
  provider: z.string().min(1),
  dialCode: z.string().min(1),
  merchantCode: z.string().min(1),
  currency: CurrencySchema,
  purpose: z.string().nullable(),
});

export const BankAccountSchema = z.object({
  id: z.string().min(1),
  bank: z.string().min(1),
  accountName: z.string().min(1),
  accountNumber: z.string().min(1),
  currency: CurrencySchema,
  purpose: z.string().nullable(),
});

export const GivingAccountsSchema = z.object({
  scripture: z.string().min(1),
  scriptureRef: z.string().min(1),
  mobileMoney: z.array(MobileMoneyAccountSchema),
  bankAccounts: z.array(BankAccountSchema),
});
export type GivingAccounts = z.infer<typeof GivingAccountsSchema>;

export const RedirectEntrySchema = z.object({
  source: z.string().startsWith("/"),
  destination: z.string().startsWith("/"),
  permanent: z.boolean(),
});
export type RedirectEntry = z.infer<typeof RedirectEntrySchema>;

export const NewsletterSubscribeSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  website: z.string().max(0).optional(), // Honeypot field
});
export type NewsletterSubscribeInput = z.infer<typeof NewsletterSubscribeSchema>;

export const HistoryMilestoneSchema = z.object({
  year: z.string().min(1),
  text: z.string().min(1),
});
export type HistoryMilestone = z.infer<typeof HistoryMilestoneSchema>;

export const AboutContentSchema = z.object({
  mission: z.string().min(1),
  parishMessage: z.string().min(1),
  historyHeading: z.string().min(1),
  historyIntro: z.string().min(1),
  historyImage: z.string().min(1),
  historyImageAlt: z.string().min(1),
  timeline: z.array(HistoryMilestoneSchema).min(1),
});
export type AboutContent = z.infer<typeof AboutContentSchema>;

export const ParishServiceSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  howToApply: z.string().min(1),
  schedule: z.string().nullable(),
  fee: z.string().nullable(),
  contactLabel: z.string().min(1),
  contactHref: z.string().startsWith("/"),
});
export type ParishService = z.infer<typeof ParishServiceSchema>;

export const GalleryPhotoSchema = z.object({
  id: z.string().min(1),
  src: z.string().startsWith("/"),
  alt: z.string().min(1),
  caption: z.string().nullable().optional(),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
});
export type GalleryPhoto = z.infer<typeof GalleryPhotoSchema>;

export const GalleryAlbumSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  dateLabel: z.string().min(1),
  description: z.string().min(1),
  coverImage: z.string().startsWith("/"),
  coverAlt: z.string().min(1),
  photos: z.array(GalleryPhotoSchema).min(1),
});
export type GalleryAlbum = z.infer<typeof GalleryAlbumSchema>;
