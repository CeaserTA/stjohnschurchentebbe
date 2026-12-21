import type { Metadata } from "next";
import { formatPhoneDisplay } from "@stjohns/shared";
import { getSettings } from "@/lib/content";
import { ContactForm } from "@/components/contact/contact-form";
import { PrayerRequestForm } from "@/components/contact/prayer-request-form";

export const metadata: Metadata = {
  title: "Contact and prayer",
  description:
    "Contact the Parish Office at St. John's Parish Church, Entebbe or share a confidential prayer request.",
  alternates: {
    canonical: "/contact-us",
  },
};

export default async function ContactUsPage() {
  const settings = await getSettings();

  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 py-6 md:px-8 md:py-12">
      <div className="flex flex-col gap-10 text-left">
        <header className="flex flex-col gap-6">
          <div className="flex max-w-[680px] flex-col gap-2">
            <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary text-balance lg:text-[36px]">
              Contact and prayer
            </h1>
            <p className="text-[17px] leading-[1.6] text-muted-foreground text-pretty">
              Reach the Parish Office in Entebbe or share a prayer request with our
              clergy and intercession team.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 border-y border-border py-5 md:grid-cols-3">
            <div className="flex flex-col gap-1">
              <p className="text-[14px] font-semibold text-foreground">Phone</p>
              <div className="flex flex-col gap-0.5">
                {settings.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    className="inline-flex min-h-8 w-fit items-center text-[15px] text-primary hover:underline underline-offset-4 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                  >
                    {formatPhoneDisplay(phone)}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-[14px] font-semibold text-foreground">Email</p>
              <a
                href={`mailto:${settings.email}`}
                className="inline-flex min-h-8 w-fit items-center break-all text-[15px] text-primary underline underline-offset-4 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
              >
                {settings.email}
              </a>
              <p className="pt-1 text-[14px] text-muted-foreground">
                {settings.address}
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-[14px] font-semibold text-foreground">Office hours</p>
              <p className="text-[15px] text-muted-foreground">
                {settings.officeHours}
              </p>
              <p className="text-[15px] text-muted-foreground">
                {settings.sundayHours}
              </p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <section
            aria-labelledby="send-message-heading"
            className="flex flex-col gap-5 lg:col-span-6"
          >
            <h2
              id="send-message-heading"
              className="font-heading text-[24px] font-semibold leading-[1.25] text-primary"
            >
              Send a message
            </h2>
            <ContactForm officeEmail={settings.email} />
          </section>

          <section
            id="prayer"
            aria-labelledby="prayer-request-heading"
            className="flex scroll-mt-24 flex-col gap-5 rounded-md border border-border bg-surface p-6 lg:col-span-6 lg:p-8"
          >
            <div className="flex flex-col gap-1">
              <h2
                id="prayer-request-heading"
                className="font-heading text-[24px] font-semibold leading-[1.25] text-primary"
              >
                Prayer request
              </h2>
              <p className="text-[15px] leading-[1.5] text-muted-foreground">
                Leave your name blank if you prefer to share anonymously.
              </p>
            </div>
            <PrayerRequestForm />
          </section>
        </div>
      </div>
    </div>
  );
}
