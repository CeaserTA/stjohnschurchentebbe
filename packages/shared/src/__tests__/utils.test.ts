import { describe, expect, it } from "vitest";
import {
  Money,
  ROLE_PERMISSIONS,
  SiteSettingsSchema,
  formatDate,
  formatPhoneDisplay,
  formatTime,
  isValidPhone,
  normalizePhone,
  toSlug,
} from "../index";

describe("Money", () => {
  it("formats UGX without decimals and avoids float drift", () => {
    const a = Money.fromMajorUnits("20000", "UGX");
    const b = Money.fromMajorUnits(30000, "UGX");
    const total = a.add(b);

    expect(total.format()).toBe("UGX 50,000");
    expect(total.toDecimalString()).toBe("50000.00");
  });

  it("handles USD cents accurately without float errors", () => {
    const a = Money.fromMajorUnits("0.10", "USD");
    const b = Money.fromMajorUnits("0.20", "USD");
    const sum = a.add(b);

    expect(sum.toDecimalString()).toBe("0.30");
    expect(sum.format()).toBe("USD 0.30");
  });

  it("throws on currency mismatch", () => {
    const ugx = Money.fromMajorUnits(1000, "UGX");
    const usd = Money.fromMajorUnits(10, "USD");
    expect(() => ugx.add(usd)).toThrow(/Currency mismatch/);
  });
});

describe("Phone", () => {
  it("normalizes Ugandan local and international formats to E.164", () => {
    expect(normalizePhone("0755094626")).toBe("+256755094626");
    expect(normalizePhone("0755 094 626")).toBe("+256755094626");
    expect(normalizePhone("256755094626")).toBe("+256755094626");
    expect(normalizePhone("+256 755 094626")).toBe("+256755094626");
  });

  it("formats E.164 Ugandan phone for display", () => {
    expect(formatPhoneDisplay("+256755094626")).toBe("+256 755 094626");
  });

  it("rejects invalid phone numbers", () => {
    expect(isValidPhone("12345")).toBe(false);
    expect(() => normalizePhone("not-a-phone")).toThrow();
  });
});

describe("Slug", () => {
  it("creates clean URL slugs", () => {
    expect(toSlug("St. John's Parish Church, Entebbe")).toBe("st-johns-parish-church-entebbe");
    expect(toSlug("Fathers' Union (FU)")).toBe("fathers-union-fu");
    expect(toSlug("  Morning Glory — 7:00 AM  ")).toBe("morning-glory-7-00-am");
  });
});

describe("Date & Time (Africa/Kampala)", () => {
  it("formats date-only ISO strings as d M Y", () => {
    expect(formatDate("2026-07-05")).toBe("5 Jul 2026");
    expect(formatDate("2026-07-19")).toBe("19 Jul 2026");
    expect(formatDate("2026-09-27")).toBe("27 Sep 2026");
  });

  it("formats UTC instants in Africa/Kampala 12-hour time", () => {
    expect(formatTime("2026-07-19T04:00:00Z")).toBe("7:00 AM");
    expect(formatTime("2026-07-19T12:30:00Z")).toBe("3:30 PM");
  });
});

describe("Permissions", () => {
  it("restricts individual giving permissions to finance/admin roles", () => {
    expect(ROLE_PERMISSIONS.treasurer).toContain("giving.read");
    expect(ROLE_PERMISSIONS.treasurer).toContain("giving.confirm");
    expect(ROLE_PERMISSIONS.secretary).not.toContain("giving.read");
    expect(ROLE_PERMISSIONS.secretary).toContain("giving.read_totals");
    expect(ROLE_PERMISSIONS.editor).not.toContain("giving.read");
    expect(ROLE_PERMISSIONS.leader).not.toContain("giving.read");
  });

  it("restricts prayer.view to admin and super_admin", () => {
    expect(ROLE_PERMISSIONS.super_admin).toContain("prayer.view");
    expect(ROLE_PERMISSIONS.admin).toContain("prayer.view");
    expect(ROLE_PERMISSIONS.editor).not.toContain("prayer.view");
    expect(ROLE_PERMISSIONS.treasurer).not.toContain("prayer.view");
  });
});

describe("SiteSettingsSchema", () => {
  it("validates valid church settings", () => {
    const parsed = SiteSettingsSchema.parse({
      churchName: "St. John's Parish Church, Entebbe",
      shortName: "St. John's",
      tagline: "Growing together in faith, worship and service to Christ.",
      fullTagline: "A warm and welcoming parish family in Entebbe.",
      address: "Circular Road, Entebbe, Uganda",
      shortAddress: "Entebbe, Uganda",
      email: "info@stjohnschurchentebbe.com",
      phones: ["+256755094626"],
      officeHours: "Monday to Saturday, 7:00 AM–8:00 PM",
      sundayHours: "Sunday: Open",
      mapUrl: "https://www.google.com/maps/place/St.+John%27s+Parish+Church,+Entebbe",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=test",
      youtubeChannelUrl: "https://www.youtube.com/@st.johnsparishentebbeofficial",
      socials: { youtube: "https://www.youtube.com/@st.johnsparishentebbeofficial" },
      hero: {
        heading: "St. John's Parish Church, Entebbe",
        lead: "Growing together in faith, worship and service to Christ.",
        image: "/images/home/church-building.jpeg",
        imageAlt: "St. John's Parish Church building",
      },
      vicarWelcome: {
        quote: "Welcome to St. John's Church, Entebbe.",
        shortQuote: "Welcome to St. John's Church, Entebbe.",
        author: "Rev. Canon James Rocky Ssendegeya",
        role: "Vicar",
        scripture: "Whatever you do in word or deed...",
        scriptureRef: "Colossians 3:17 (NKJV)",
        image: "/images/team/vicar.jpeg",
        imageAlt: "Vicar",
      },
      givingCallout: "Your generosity sustains parish ministry.",
      footerMotif: "WORSHIP · GROW · SERVE · LOVE",
    });

    expect(parsed.churchName).toBe("St. John's Parish Church, Entebbe");
  });
});
