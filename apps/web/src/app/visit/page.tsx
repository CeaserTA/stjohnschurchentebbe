import type { Metadata } from "next";
import { Navigation } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  Separator,
} from "@stjohns/ui";
import { getAboutContent, getFaqs, getProgramme, getSettings } from "@/lib/content";
import { MapFacade } from "@/components/sections/map-facade";
import { SundayServiceList } from "@/components/sections/sunday-service-list";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Plan your visit",
  description:
    "Sunday service times, directions, map, and frequently asked questions for visiting St. John's Parish Church, Entebbe.",
  alternates: {
    canonical: "/visit",
  },
};

export default async function VisitPage() {
  const [settings, programme, about, faqs] = await Promise.all([
    getSettings(),
    getProgramme(),
    getAboutContent(),
    getFaqs(),
  ]);

  const siteUrl = process.env.WEB_URL || "https://stjohnschurchentebbe.com";

  const churchJsonLd = {
    "@context": "https://schema.org",
    "@type": "Church",
    name: settings.churchName,
    url: `${siteUrl}/visit`,
    email: settings.email,
    telephone: settings.phones[0],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Circular Road",
      addressLocality: "Entebbe",
      addressCountry: "UG",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={churchJsonLd} />
      <JsonLd data={faqJsonLd} />

      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-12 px-4 py-6 md:px-8 md:py-12 lg:gap-16">
        <section className="flex flex-col gap-2 text-left">
          <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary lg:text-[36px]">
            Plan your visit
          </h1>
        </section>

        {/* Row 1: Sunday service times + What to expect */}
        <section
          aria-label="Service times and what to expect"
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          <div className="flex flex-col gap-4 lg:col-span-6">
            <h2 className="font-heading text-[24px] font-semibold leading-[1.25] text-primary text-left">
              This Sunday
            </h2>
            <SundayServiceList services={programme.sundayServices} showEndTime />
          </div>

          <Separator className="lg:hidden" />

          <div className="flex flex-col gap-4 lg:col-span-6">
            <h2 className="font-heading text-[24px] font-semibold leading-[1.25] text-primary text-left">
              What to expect
            </h2>
            <div className="flex flex-col gap-3 rounded-md border border-border bg-surface p-5 text-left sm:p-6">
              <p className="text-[15px] leading-[1.6] text-foreground text-pretty">
                {about.parishMessage}
              </p>
              <ul className="flex flex-col gap-2 border-t border-border pt-3 text-[15px] leading-[1.5] text-muted-foreground">
                <li>
                  Morning worship services run for 90 minutes (7:00 AM, 9:00 AM, and 11:00 AM);
                  the afternoon Lugbara service runs from 3:00 PM to 5:00 PM.
                </li>
                <li>
                  Sunday School meets alongside the 9:00 AM, 11:00 AM, and 3:00 PM services.
                </li>
                <li>
                  Ushers and the Parish Office are available after every service to welcome visitors
                  and answer questions.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <Separator />

        {/* Row 2: Location + Common questions */}
        <section
          aria-label="Location and common questions"
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          <div className="flex flex-col gap-4 lg:col-span-6">
            <h2 className="font-heading text-[24px] font-semibold leading-[1.25] text-primary text-left">
              Location
            </h2>
            <MapFacade
              embedUrl={settings.mapEmbedUrl}
              churchName={settings.churchName}
              address={settings.address}
            />
            <div>
              <Button variant="secondary" asChild>
                <a
                  href={settings.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation aria-hidden="true" />
                  Get directions
                </a>
              </Button>
            </div>
          </div>

          <Separator className="lg:hidden" />

          <div className="flex flex-col gap-4 lg:col-span-6">
            <h2 className="font-heading text-[24px] font-semibold leading-[1.25] text-primary text-left">
              Common questions
            </h2>
            <Accordion type="single" collapsible className="border-t border-border">
              {faqs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </div>
    </>
  );
}
