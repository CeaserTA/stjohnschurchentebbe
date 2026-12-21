import type { Metadata } from "next";
import Link from "next/link";
import { formatPhoneDisplay } from "@stjohns/shared";
import { Alert, AlertDescription, AlertTitle } from "@stjohns/ui";
import { getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How St. John's Parish Church, Entebbe collects, uses, and protects personal information.",
  alternates: {
    canonical: "/privacy",
  },
};

export default async function PrivacyPage() {
  const settings = await getSettings();
  const primaryPhone = settings.phones[0] ?? "+256755094626";

  // TODO(TBC: Q-11): Final wording, retention periods, and Data Protection contact to be confirmed by the Parish Legal Advisor under the Uganda Data Protection and Privacy Act, 2019.
  // TODO(TBC: Q-15): Update analytics section once privacy-friendly analytics choice is confirmed by Communications.

  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 py-6 md:px-8 md:py-12">
      <article className="flex max-w-[720px] flex-col gap-8 text-left">
        <header className="flex flex-col gap-2">
          <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary text-balance lg:text-[36px]">
            Privacy Policy
          </h1>
          <p className="text-[15px] text-muted-foreground">
            {settings.churchName}
          </p>
        </header>

        <Alert>
          <AlertTitle>Draft policy for parish review</AlertTitle>
          <AlertDescription>
            This is a plain-language draft prepared for St. John&apos;s Parish Church,
            Entebbe under the Uganda Data Protection and Privacy Act, 2019. Final legal
            wording and retention periods are awaiting confirmation by the Parish
            Office before live member data collection begins.
          </AlertDescription>
        </Alert>

        <section className="flex flex-col gap-3">
          <h2 className="font-heading text-[22px] font-semibold leading-[1.3] text-primary">
            1. Information we collect
          </h2>
          <p className="text-[16px] leading-[1.65] text-foreground text-pretty">
            When you register as a member, contact the Parish Office, submit a prayer
            request, register for an event, or subscribe to our newsletter, we may
            collect:
          </p>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[16px] leading-[1.6] text-foreground">
            <li>
              Contact details such as your full name, phone number, email address, and
              residential village or zone.
            </li>
            <li>
              Membership details such as date of birth, gender, marital status, date
              joined, parish cell, and optional profile photo.
            </li>
            <li>
              Messages, prayer requests, and event or sacrament class registrations you
              choose to submit.
            </li>
            <li>
              Giving references and receipt records when online giving tracking is
              enabled. We never collect or store mobile money PINs or bank card numbers.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-heading text-[22px] font-semibold leading-[1.3] text-primary">
            2. How we use your information
          </h2>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[16px] leading-[1.6] text-foreground">
            <li>To maintain accurate parish membership and sacrament records.</li>
            <li>To connect you with your parish cell, fellowships, and pastoral care.</li>
            <li>To respond to messages, prayer requests, and class enquiries.</li>
            <li>
              To send parish news and updates only if you have chosen to subscribe.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-heading text-[22px] font-semibold leading-[1.3] text-primary">
            3. Who can access your data
          </h2>
          <p className="text-[16px] leading-[1.65] text-foreground text-pretty">
            We do not sell or share parishioner information with third-party marketers.
            Access inside the parish system is strictly role-based:
          </p>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[16px] leading-[1.6] text-foreground">
            <li>
              Member records are accessible only to authorised clergy and Parish Office
              staff.
            </li>
            <li>
              Private prayer requests are restricted to clergy and authorised pastoral
              leaders and are never published.
            </li>
            <li>
              Individual giving records are strictly confidential and visible only to
              authorised Finance roles and to the member themselves.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-heading text-[22px] font-semibold leading-[1.3] text-primary">
            4. Storage, cookies, and retention
          </h2>
          <p className="text-[16px] leading-[1.65] text-foreground text-pretty">
            We keep membership records while you remain part of our parish community,
            or until you ask the Parish Office to update or remove them, except where
            canonical or financial records must be retained by law. This website uses
            only essential browser storage (such as keeping your registration form
            progress in your browser tab until you submit) and does not run third-party
            advertising trackers. Embedded sermon videos load only when you choose to
            play them, and our location map uses an embedded Google Map.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-heading text-[22px] font-semibold leading-[1.3] text-primary">
            5. Your rights and how to contact us
          </h2>
          <p className="text-[16px] leading-[1.65] text-foreground text-pretty">
            Under the Uganda Data Protection and Privacy Act, 2019, you may ask to see
            the personal data we hold about you, ask us to correct inaccurate details,
            unsubscribe from parish emails at any time, or request deletion of your
            records.
          </p>
          <p className="text-[16px] leading-[1.65] text-foreground text-pretty">
            To make a privacy request, contact the Parish Office at{" "}
            <a
              href={`mailto:${settings.email}`}
              className="font-semibold text-primary underline underline-offset-4"
            >
              {settings.email}
            </a>
            , call{" "}
            <a
              href={`tel:${primaryPhone}`}
              className="font-semibold text-primary underline underline-offset-4 tabular-nums"
            >
              {formatPhoneDisplay(primaryPhone)}
            </a>
            , or use our{" "}
            <Link
              href="/contact-us"
              className="font-semibold text-primary underline underline-offset-4"
            >
              Contact page
            </Link>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
