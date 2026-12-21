import { describe, expect, it } from "vitest";
import {
  getAnnouncements,
  getCellGroups,
  getEvents,
  getFaqs,
  getGivingAccounts,
  getLatestSermons,
  getMinistries,
  getMinistryBySlug,
  getProgramme,
  getRedirects,
  getSacraments,
  getSettings,
  getTeam,
  getUpcomingEvents,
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

  it("loads active announcements with pinned items first", async () => {
    const active = await getAnnouncements({ activeOnly: true, limit: 3 });
    expect(active.length).toBeGreaterThan(0);
    expect(active.length).toBeLessThanOrEqual(3);
    expect(active[0]?.pinned).toBe(true);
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

  it("loads events, sacraments, team, faqs, giving accounts, cells, and redirects", async () => {
    const [upcoming, past, sacraments, team, faqs, giving, cells, redirects] = await Promise.all([
      getUpcomingEvents(3),
      getEvents("past"),
      getSacraments(),
      getTeam(),
      getFaqs(),
      getGivingAccounts(),
      getCellGroups(),
      getRedirects(),
    ]);

    expect(upcoming).toHaveLength(0);
    expect(past).toHaveLength(2);
    expect(sacraments).toHaveLength(4);
    expect(team.length).toBeGreaterThanOrEqual(3);
    expect(faqs).toHaveLength(6);
    expect(giving.mobileMoney).toHaveLength(3);
    expect(giving.bankAccounts).toHaveLength(3);
    expect(cells.map((c) => c.name)).toEqual(["North", "East", "South", "West"]);
    expect(redirects.length).toBeGreaterThanOrEqual(3);
  });
});
