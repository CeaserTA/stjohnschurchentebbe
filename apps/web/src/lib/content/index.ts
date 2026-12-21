import fs from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import {
  AboutContentSchema,
  AnnouncementSchema,
  BlogPostSchema,
  CellGroupSchema,
  FaqSchema,
  GalleryAlbumSchema,
  GivingAccountsSchema,
  MinistrySchema,
  ParishEventSchema,
  ParishServiceSchema,
  ProgrammeSchema,
  RedirectEntrySchema,
  SacramentSchema,
  SermonSchema,
  SiteSettingsSchema,
  TeamMemberSchema,
  type AboutContent,
  type Announcement,
  type BlogPost,
  type CellGroup,
  type Faq,
  type GalleryAlbum,
  type GivingAccounts,
  type Ministry,
  type MinistryCategory,
  type ParishEvent,
  type ParishService,
  type Programme,
  type RedirectEntry,
  type Sacrament,
  type Sermon,
  type SiteSettings,
  type TeamMember,
} from "@stjohns/shared";
import { getApiInternalUrl, getContentSource, resolveContentDir } from "./config";

async function loadJson<T>(
  filename: string,
  schema: z.ZodType<T>,
  apiEndpoint: string,
  tags: string[],
): Promise<T> {
  if (getContentSource() === "api") {
    const base = getApiInternalUrl().replace(/\/$/, "");
    const res = await fetch(`${base}/api/v1/public/${apiEndpoint}`, {
      next: { tags, revalidate: 300 },
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch /public/${apiEndpoint} (${res.status})`);
    }
    const data: unknown = await res.json();
    return schema.parse(data);
  }

  const filePath = path.join(resolveContentDir(), filename);
  const raw = await fs.readFile(filePath, "utf8");
  const parsed: unknown = JSON.parse(raw);
  return schema.parse(parsed);
}

/**
 * Returns today's YYYY-MM-DD date string in Africa/Kampala timezone.
 */
export function getKampalaTodayIso(now: Date = new Date()): string {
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

/**
 * Returns true only if a notice is active AND not past-dated relative to today in Africa/Kampala.
 * Past-dated notices are never treated as current.
 */
export function isAnnouncementCurrent(
  item: Announcement,
  todayIso: string = getKampalaTodayIso(),
): boolean {
  if (!item.active) return false;
  if (item.date && item.date < todayIso) return false;
  return true;
}

export async function getSettings(): Promise<SiteSettings> {
  return loadJson("settings.json", SiteSettingsSchema, "settings", ["settings"]);
}

export async function getAboutContent(): Promise<AboutContent> {
  return loadJson("about.json", AboutContentSchema, "pages/about", ["about"]);
}

export async function getServices(): Promise<ParishService[]> {
  return loadJson("services.json", z.array(ParishServiceSchema), "services", ["services"]);
}

export async function getProgramme(): Promise<Programme> {
  return loadJson("programme.json", ProgrammeSchema, "programme", ["programme"]);
}

export async function getAnnouncements(options?: {
  activeOnly?: boolean;
  limit?: number;
  referenceDateIso?: string;
}): Promise<Announcement[]> {
  const all = await loadJson(
    "announcements.json",
    z.array(AnnouncementSchema),
    "announcements",
    ["announcements"],
  );
  const todayIso = options?.referenceDateIso ?? getKampalaTodayIso();
  const filtered = options?.activeOnly
    ? all.filter((item) => isAnnouncementCurrent(item, todayIso))
    : all;
  const sorted = [...filtered].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    if (a.date && b.date) return b.date.localeCompare(a.date);
    if (a.date) return -1;
    if (b.date) return 1;
    return 0;
  });
  return typeof options?.limit === "number" ? sorted.slice(0, options.limit) : sorted;
}

export async function getMinistries(category?: MinistryCategory): Promise<Ministry[]> {
  const all = await loadJson(
    "ministries.json",
    z.array(MinistrySchema),
    "ministries",
    ["ministries"],
  );
  return category ? all.filter((item) => item.category === category) : all;
}

export async function getMinistryBySlug(slug: string): Promise<Ministry | null> {
  const all = await getMinistries();
  return all.find((item) => item.slug === slug) ?? null;
}

export async function getSacraments(): Promise<Sacrament[]> {
  return loadJson("sacraments.json", z.array(SacramentSchema), "sacraments", ["sacraments"]);
}

export async function getSacramentBySlug(slug: string): Promise<Sacrament | null> {
  const all = await getSacraments();
  return all.find((item) => item.slug === slug) ?? null;
}

function parseFrontmatterMarkdown(raw: string): { meta: Record<string, string>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { meta: {}, body: raw.trim() };
  }
  const meta: Record<string, string> = {};
  const lines = (match[1] ?? "").split(/\r?\n/);
  for (const line of lines) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, "");
    if (key) meta[key] = val;
  }
  return { meta, body: (match[2] ?? "").trim() };
}

export async function getPosts(): Promise<BlogPost[]> {
  if (getContentSource() === "api") {
    const base = getApiInternalUrl().replace(/\/$/, "");
    const res = await fetch(`${base}/api/v1/public/posts`, {
      next: { tags: ["posts"], revalidate: 300 },
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch /public/posts (${res.status})`);
    }
    const data: unknown = await res.json();
    return z.array(BlogPostSchema).parse(data);
  }

  const postsDir = path.join(resolveContentDir(), "posts");
  const entries = await fs.readdir(/* turbopackIgnore: true */ postsDir);
  const mdFiles = entries.filter((f) => f.endsWith(".md"));

  const posts = await Promise.all(
    mdFiles.map(async (file) => {
      const raw = await fs.readFile(/* turbopackIgnore: true */ path.join(postsDir, file), "utf8");
      const { meta, body } = parseFrontmatterMarkdown(raw);
      const slug = meta.slug || file.replace(/\.md$/, "");
      return BlogPostSchema.parse({
        slug,
        title: meta.title ?? slug,
        date: meta.date ?? "2026-01-01",
        author: meta.author ?? "Parish Office",
        image: meta.image || null,
        imageAlt: meta.imageAlt || null,
        summary: meta.summary ?? body.split(/\r?\n\r?\n/)[0] ?? "",
        body,
      });
    }),
  );

  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const all = await getPosts();
  return all.find((item) => item.slug === slug) ?? null;
}

export async function getTeam(): Promise<TeamMember[]> {
  return loadJson("team.json", z.array(TeamMemberSchema), "team", ["team"]);
}

export async function getFaqs(): Promise<Faq[]> {
  return loadJson("faqs.json", z.array(FaqSchema), "faqs", ["faqs"]);
}

export async function getSermons(limit?: number): Promise<Sermon[]> {
  const all = await loadJson("sermons.json", z.array(SermonSchema), "sermons", ["sermons"]);
  const sorted = [...all].sort((a, b) => b.date.localeCompare(a.date));
  return typeof limit === "number" ? sorted.slice(0, limit) : sorted;
}

export async function getLatestSermons(limit = 3): Promise<Sermon[]> {
  return getSermons(limit);
}

export async function getEvents(status?: "upcoming" | "past"): Promise<ParishEvent[]> {
  const all = await loadJson("events.json", z.array(ParishEventSchema), "events", ["events"]);
  const filtered = status ? all.filter((item) => item.status === status) : all;
  return [...filtered].sort((a, b) =>
    status === "upcoming" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date),
  );
}

export async function getUpcomingEvents(limit = 3): Promise<ParishEvent[]> {
  const upcoming = await getEvents("upcoming");
  return upcoming.slice(0, limit);
}

export async function getEventBySlug(slug: string): Promise<ParishEvent | null> {
  const all = await getEvents();
  return all.find((item) => item.slug === slug) ?? null;
}

export async function getGalleryAlbums(): Promise<GalleryAlbum[]> {
  return loadJson(
    "gallery.json",
    z.array(GalleryAlbumSchema),
    "gallery",
    ["gallery"],
  );
}

export async function getGalleryAlbumBySlug(slug: string): Promise<GalleryAlbum | null> {
  const all = await getGalleryAlbums();
  return all.find((item) => item.slug === slug) ?? null;
}

export async function getGivingAccounts(): Promise<GivingAccounts> {
  return loadJson(
    "giving-accounts.json",
    GivingAccountsSchema,
    "giving-accounts",
    ["giving-accounts"],
  );
}

export async function getCellGroups(): Promise<CellGroup[]> {
  return loadJson("cell-groups.json", z.array(CellGroupSchema), "cell-groups", ["cell-groups"]);
}

export async function getRedirects(): Promise<RedirectEntry[]> {
  return loadJson("redirects.json", z.array(RedirectEntrySchema), "redirects", ["redirects"]);
}
