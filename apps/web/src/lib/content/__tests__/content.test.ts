import { describe, expect, it } from "vitest";
import {
  getAboutContent,
  getAnnouncements,
  getCellGroups,
  getEventBySlug,
  getEvents,
  getFaqs,
  getGalleryAlbumBySlug,
  getGalleryAlbums,
  getGivingAccounts,
  getLatestSermons,
  getMinistries,
  getMinistryBySlug,
  getPostBySlug,
  getPosts,
  getProgramme,
  getRedirects,
  getSacramentBySlug,
  getSacraments,
  getServices,
  getSettings,
  getTeam,
  getUpcomingEvents,
  isAnnouncementCurrent,
} from "../index";

describe("content data layer (JSON source)", () => {
  it("loads and validates church settings", async () => {
    const settings = await getSettings();
    expect(settings.churchName).toBe("St. John's Parish Church, Entebbe");
    expect(settings.email).toBe("info@stjohnschurchentebbe.com");
    expect(settings.phones).toContain("+256755094626");
    expect(settings.socials.youtube).toContain("youtube.com");
  });

  it("loads all 4 Sunday services and weekly programme", async () => {
    const programme = await getProgramme();
    expect(programme.sundayServices).toHaveLength(4);
    expect(programme.sundayServices.map((s) => s.label)).toEqual([
      "1st service",
      "2nd service",
      "3rd service",
      "Lugbara service",
    ]);
    expect(programme.weeklySchedule.length).toBeGreaterThanOrEqual(7);
  });

  it("never returns past-dated notices as current", async () => {
    const active = await getAnnouncements({
      activeOnly: true,
      referenceDateIso: "2026-12-21",
    });
    expect(active.length).toBeGreaterThan(0);
    expect(active[0]?.pinned).toBe(true);
    for (const notice of active) {
      expect(notice.active).toBe(true);
      if (notice.date) {
        expect(notice.date >= "2026-12-21").toBe(true);
      }
    }

    // Even if a notice is marked active: true, a past date must exclude it from current notices.
    expect(
      isAnnouncementCurrent(
        {
          id: "test-past",
          slug: "test-past",
          title: "Past notice",
          dateLabel: "18 Oct 2026",
          date: "2026-10-18",
          summary: "Old",
          body: "Old",
          pinned: false,
          active: true,
        },
        "2026-12-21",
      ),
    ).toBe(false);
  });

  it("loads all 28 ministries across 3 categories", async () => {
    const all = await getMinistries();
    const leadership = await getMinistries("LEADERSHIP");
    const departments = await getMinistries("DEPARTMENT");
    const fellowships = await getMinistries("FELLOWSHIP");

    expect(all).toHaveLength(28);
    expect(leadership).toHaveLength(7);
    expect(departments).toHaveLength(8);
    expect(fellowships).toHaveLength(13);

    const choir = await getMinistryBySlug("choir");
    expect(choir?.name).toBe("Choir");
    expect(choir?.joinable).toBe(true);
  });

  it("loads latest sermons newest first", async () => {
    const latest = await getLatestSermons(1);
    expect(latest).toHaveLength(1);
    expect(latest[0]?.date).toBe("2026-07-05");
    expect(latest[0]?.title).toContain("Standing in Hope");
  });

  it("loads about content, services, team (28 with portraits), faqs, events, sacraments, giving, cells, and redirects", async () => {
    const [about, services, upcoming, past, sacraments, team, faqs, giving, cells, redirects, posts] =
      await Promise.all([
        getAboutContent(),
        getServices(),
        getUpcomingEvents(3),
        getEvents("past"),
        getSacraments(),
        getTeam(),
        getFaqs(),
        getGivingAccounts(),
        getCellGroups(),
        getRedirects(),
        getPosts(),
      ]);

    expect(about.timeline.length).toBeGreaterThanOrEqual(5);
    expect(about.timeline[0]?.year).toBe("1908");
    expect(services).toHaveLength(4);
    expect(upcoming).toHaveLength(0);
    expect(past).toHaveLength(2);
    expect(sacraments).toHaveLength(4);
    expect((await getSacramentBySlug("confirmation"))?.name).toBe("Confirmation");
    expect(posts.length).toBeGreaterThanOrEqual(1);
    expect((await getPostBySlug("this-sundays-announcements-19th-july-2026"))?.author).toBe(
      "Mubuulizi Ian Mutambi",
    );
    expect(team).toHaveLength(28);
    expect(team.filter((m) => Boolean(m.image))).toHaveLength(3);
    expect(faqs).toHaveLength(6);
    expect(giving.mobileMoney).toHaveLength(3);
    expect(giving.bankAccounts).toHaveLength(3);
    expect(cells.map((c) => c.name)).toEqual(["North", "East", "South", "West"]);
    expect(redirects.length).toBeGreaterThanOrEqual(3);

    const [albums, parishLife, pastEvent] = await Promise.all([
      getGalleryAlbums(),
      getGalleryAlbumBySlug("parish-life"),
      getEventBySlug("western-region-cultural-thanksgiving-sunday"),
    ]);
    expect(albums).toHaveLength(3);
    expect(parishLife?.photos).toHaveLength(4);
    expect(pastEvent?.status).toBe("past");
  });
});
