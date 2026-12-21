import type { Metadata } from "next";
import Link from "next/link";
import { formatPhoneDisplay } from "@stjohns/shared";
import { Alert, AlertDescription, AlertTitle } from "@stjohns/ui";
import { getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use for the St. John's Parish Church, Entebbe website and online services.",
  alternates: {
    canonical: "/terms",
  },
};

export default async function TermsPage() {
  const settings = await getSettings();
  const primaryPhone = settings.phones[0] ?? "+256755094626";

  // TODO(TBC: Q-11): Final terms wording to be confirmed by the Parish Legal Advisor before launch.

  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 py-6 md:px-8 md:py-12">
      <article className="flex max-w-[720px] flex-col gap-8 text-left">
        <header className="flex flex-col gap-2">
          <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary text-balance lg:text-[36px]">
            Terms of Use
          </h1>
          <p className="text-[15px] text-muted-foreground">
            {settings.churchName}
          </p>
        </header>

        <Alert>
          <AlertTitle>Draft terms for parish review</AlertTitle>
          <AlertDescription>
            These plain-language terms are a draft prepared for St. John&apos;s Parish
            Church, Entebbe and are awaiting final approval by the Parish Office.
          </AlertDescription>
        </Alert>

        <section className="flex flex-col gap-3">
          <h2 className="font-heading text-[22px] font-semibold leading-[1.3] text-primary">
            1. Using this website
          </h2>
          <p className="text-[16px] leading-[1.65] text-foreground text-pretty">
            This website is provided by {settings.churchName} to share service times,
            parish announcements, sermons, ministries, and community registration
            tools. Please use it respectfully and lawfully, and do not attempt to
            disrupt the service or access restricted parish records.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-heading text-[22px] font-semibold leading-[1.3] text-primary">
            2. Member registration and accounts
          </h2>
          <p className="text-[16px] leading-[1.65] text-foreground text-pretty">
            When you register as a parish member or sign up for an event or class,
            please provide accurate and up-to-date details. If you choose to create an
            optional login account once member accounts are active, please keep your
            password confidential and notify the Parish Office if you believe your
            account has been accessed without permission.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-heading text-[22px] font-semibold leading-[1.3] text-primary">
            3. Giving and financial information
          </h2>
          <p className="text-[16px] leading-[1.65] text-foreground text-pretty">
            Mobile money merchant codes and bank account numbers published on our{" "}
            <Link
              href="/giving"
              className="font-semibold text-primary underline underline-offset-4"
            >
              Give page
            </Link>{" "}
            are maintained by the Parish Office. Before confirming any transfer, please
            check that the recipient name displayed by your mobile money or banking
            provider matches St. John&apos;s Parish Church, Entebbe. Official parish
            receipts are issued only after the Parish Treasurer confirms receipt of
            funds.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-heading text-[22px] font-semibold leading-[1.3] text-primary">
            4. Content, photographs, and external links
          </h2>
          <p className="text-[16px] leading-[1.65] text-foreground text-pretty">
            Parish text, announcements, and photographs belong to {settings.churchName}{" "}
            unless credited otherwise. Please do not republish photographs of
            parishioners without permission from the Parish Office. Links to external
            services such as YouTube or Google Maps are provided for convenience; those
            services are governed by their own terms and privacy policies.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-heading text-[22px] font-semibold leading-[1.3] text-primary">
            5. Questions and contact
          </h2>
          <p className="text-[16px] leading-[1.65] text-foreground text-pretty">
            If you have questions about these terms or how your details are handled
            (see our{" "}
            <Link
              href="/privacy"
              className="font-semibold text-primary underline underline-offset-4"
            >
              Privacy Policy
            </Link>
            ), please email{" "}
            <a
              href={`mailto:${settings.email}`}
              className="font-semibold text-primary underline underline-offset-4"
            >
              {settings.email}
            </a>{" "}
            or call{" "}
            <a
              href={`tel:${primaryPhone}`}
              className="font-semibold text-primary underline underline-offset-4 tabular-nums"
            >
              {formatPhoneDisplay(primaryPhone)}
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
