import { describe, expect, it } from "vitest";
import {
  ContactFormSchema,
  EventRegistrationSchema,
  MemberRegistrationSchema,
  PrayerRequestSchema,
} from "../schemas/forms";

describe("Form Zod schemas", () => {
  it("normalizes Ugandan phone numbers in ContactFormSchema", () => {
    const parsed = ContactFormSchema.parse({
      name: "Grace Namukasa",
      phone: "0755 094 626",
      email: "grace@example.com",
      message: "Hello parish office, I would like to ask about confirmation classes.",
      website: "",
    });
    expect(parsed.phone).toBe("+256755094626");
  });

  it("rejects spam honeypot submissions in ContactFormSchema", () => {
    const res = ContactFormSchema.safeParse({
      name: "Bot",
      phone: "0755094626",
      email: "bot@example.com",
      message: "Automated message trying to submit.",
      website: "https://spam.example",
    });
    expect(res.success).toBe(false);
  });

  it("accepts anonymous private prayer requests", () => {
    const parsed = PrayerRequestSchema.parse({
      name: "",
      request: "Please pray for my mother's recovery this week.",
      isPrivate: true,
      website: "",
    });
    expect(parsed.name).toBe("");
    expect(parsed.isPrivate).toBe(true);
  });

  it("validates event registration without requiring email", () => {
    const parsed = EventRegistrationSchema.parse({
      eventSlug: "western-region-cultural-thanksgiving-sunday",
      fullName: "David Okello",
      phone: "0772430588",
      email: "",
      notes: "",
      website: "",
    });
    expect(parsed.phone).toBe("+256772430588");
  });

  it("accepts member registration without a login account or email", () => {
    const parsed = MemberRegistrationSchema.parse({
      fullName: "Sarah Nakato",
      dateOfBirth: "1992-04-12",
      gender: "FEMALE",
      maritalStatus: "MARRIED",
      phone: "0755094626",
      email: "",
      residentialAddress: "Bugonga, Zone B",
      dateJoined: "2020-01-15",
      cellGroup: "north",
      createAccount: false,
      newsletter: false,
      consent: true,
      website: "",
    });
    expect(parsed.phone).toBe("+256755094626");
    expect(parsed.createAccount).toBe(false);
  });

  it("requires email and matching 8+ char password when createAccount is checked", () => {
    const missingEmail = MemberRegistrationSchema.safeParse({
      fullName: "Samuel Kato",
      dateOfBirth: "1988-06-10",
      gender: "MALE",
      maritalStatus: "SINGLE",
      phone: "+256772651715",
      email: "",
      residentialAddress: "Katabi",
      dateJoined: "2024-03-01",
      cellGroup: "east",
      createAccount: true,
      password: "short",
      confirmPassword: "different",
      newsletter: false,
      consent: true,
      website: "",
    });
    expect(missingEmail.success).toBe(false);
    if (!missingEmail.success) {
      const paths = missingEmail.error.issues.map((i) => i.path.join("."));
      expect(paths).toContain("email");
      expect(paths).toContain("password");
      expect(paths).toContain("confirmPassword");
    }
  });

  it("rejects future dateOfBirth, missing consent, and dateJoined before dateOfBirth", () => {
    const res = MemberRegistrationSchema.safeParse({
      fullName: "Peter Musoke",
      dateOfBirth: "2099-01-01",
      gender: "MALE",
      maritalStatus: "SINGLE",
      phone: "0755094626",
      email: "peter@example.com",
      residentialAddress: "",
      dateJoined: "2020-01-01",
      cellGroup: "west",
      createAccount: false,
      newsletter: false,
      consent: false,
      website: "",
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      const paths = res.error.issues.map((i) => i.path.join("."));
      expect(paths).toContain("dateOfBirth");
      expect(paths).toContain("dateJoined");
      expect(paths).toContain("consent");
    }
  });
});
