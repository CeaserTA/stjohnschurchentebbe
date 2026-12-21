import type { MetadataRoute } from "next";
import {
  getEvents,
  getGalleryAlbums,
  getMinistries,
  getPosts,
  getSacraments,
} from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = (process.env.WEB_URL || "https://stjohnschurchentebbe.com").replace(
    /\/$/,
    "",
  );

  const [ministries, sacraments, posts, events, albums] = await Promise.all([
    getMinistries(),
    getSacraments(),
    getPosts(),
    getEvents(),
    getGalleryAlbums(),
  ]);

  const staticPaths = [
    { path: "/", priority: 1.0 },
    { path: "/visit", priority: 0.9 },
    { path: "/program", priority: 0.9 },
    { path: "/giving", priority: 0.9 },
    { path: "/join", priority: 0.9 },
    { path: "/about-us", priority: 0.8 },
    { path: "/team", priority: 0.8 },
    { path: "/services", priority: 0.8 },
    { path: "/announcements", priority: 0.8 },
    { path: "/ministries", priority: 0.8 },
    { path: "/sacraments", priority: 0.8 },
    { path: "/sermons", priority: 0.8 },
    { path: "/blog", priority: 0.8 },
    { path: "/events", priority: 0.8 },
    { path: "/gallery", priority: 0.7 },
    { path: "/contact-us", priority: 0.8 },
    { path: "/privacy", priority: 0.3 },
    { path: "/terms", priority: 0.3 },
  ];

  return [
    ...staticPaths.map((entry) => ({
      url: `${siteUrl}${entry.path === "/" ? "" : entry.path}`,
      priority: entry.priority,
    })),
    ...ministries.map((item) => ({
      url: `${siteUrl}/ministries/${item.slug}`,
      priority: 0.6,
    })),
    ...sacraments.map((item) => ({
      url: `${siteUrl}/sacraments/${item.slug}`,
      priority: 0.7,
    })),
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      priority: 0.7,
    })),
    ...events.map((event) => ({
      url: `${siteUrl}/events/${event.slug}`,
      lastModified: new Date(event.date),
      priority: 0.6,
    })),
    ...albums.map((album) => ({
      url: `${siteUrl}/gallery/${album.slug}`,
      priority: 0.6,
    })),
  ];
}
