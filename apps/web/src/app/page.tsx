import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Navigation } from "lucide-react";
import { formatDate } from "@stjohns/shared";
import { Button, Separator } from "@stjohns/ui";
import {
  getAnnouncements,
  getLatestSermons,
  getProgramme,
  getSettings,
  getUpcomingEvents,
} from "@/lib/content";
import { MapFacade } from "@/components/sections/map-facade";
import { JsonLd } from "@/components/seo/json-ld";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    title: settings.churchName,
    description: settings.fullTagline,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: settings.churchName,
      description: settings.fullTagline,
      type: "website",
      images: [
        {
          url: settings.hero.image,
          width: 1280,
          height: 720,
          alt: settings.hero.imageAlt,
        },
      ],
    },
  };
}

export default async function HomePage() {
  const [settings, programme, announcements, upcomingEvents, latestSermons] = await Promise.all([
    getSettings(),
    getProgramme(),
    getAnnouncements({ activeOnly: true, limit: 3 }),
    getUpcomingEvents(3),
    getLatestSermons(1),
  ]);

  const latestSermon = latestSermons[0] ?? null;
  const siteUrl = process.env.WEB_URL || "https://stjohnschurchentebbe.com";

  const churchJsonLd = {
    "@context": "https://schema.org",
    "@type": "Church",
    name: settings.churchName,
    url: siteUrl,
    email: settings.email,
    telephone: settings.phones[0],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Circular Road",
      addressLocality: "Entebbe",
      addressCountry: "UG",
    },
    sameAs: settings.socials.youtube ? [settings.socials.youtube] : [],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: settings.churchName,
    url: siteUrl,
  };

  return (
    <>
      <JsonLd data={churchJsonLd} />
      <JsonLd data={websiteJsonLd} />

      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-12 px-4 py-6 md:px-8 md:py-12 lg:gap-16">
        {/* 1. Hero photograph and parish welcome */}
        <section aria-labelledby="home-heading" className="flex flex-col gap-5 md:gap-6">
          <div className="overflow-hidden rounded-md border border-border bg-surface">
            <Image
              src={settings.hero.image}
              alt={settings.hero.imageAlt}
              width={1280}
              height={720}
              priority
              sizes="(max-width: 1120px) 100vw, 1120px"
              className="h-[220px] w-full object-cover object-[50%_30%] sm:h-[320px] lg:h-[420px]"
            />
          </div>

          <div className="grid grid-cols-1 gap-2 lg:grid-cols-12 lg:items-baseline lg:gap-6">
            <div className="lg:col-span-7">
              <h1
                id="home-heading"
                className="font-heading text-[28px] font-semibold leading-[1.2] text-primary text-left text-balance lg:text-[36px]"
              >
                {settings.hero.heading}
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-prose text-[17px] leading-[1.6] text-foreground text-left text-pretty">
                {settings.hero.lead}
              </p>
            </div>
          </div>
        </section>

        <Separator />

        {/* 2 & 3. This Sunday + This week */}
        <section
          aria-labelledby="this-sunday-heading"
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          {/* This Sunday timetable (docs/16 #2, TODO(TBC: Q-17) for Lugbara Sunday School time) */}
          <div className="flex flex-col gap-5 lg:col-span-7 lg:gap-6">
            <h2
              id="this-sunday-heading"
              className="font-heading text-[24px] font-semibold leading-[1.25] text-primary text-left"
            >
              This Sunday
            </h2>

            <ul className="divide-y divide-border border-y border-border">
              {programme.sundayServices.map((service) => (
                <li
                  key={service.id}
                  className="flex items-baseline justify-between gap-4 py-4"
                >
                  <span className="shrink-0 text-[15px] font-semibold leading-[1.3] text-foreground tabular-nums">
                    {service.startTime}
                  </span>
                  <div className="flex flex-col items-end text-right">
                    <span className="text-[15px] font-semibold leading-[1.4] text-foreground">
                      {service.label}
                    </span>
                    {service.sundaySchool ? (
                      <span className="text-[14px] leading-[1.4] text-muted-foreground tabular-nums">
                        {service.sundaySchool}
                      </span>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3">
              <Button variant="default" asChild>
                <Link href="/visit">Plan your visit</Link>
              </Button>
              <Button variant="secondary" asChild>
                <a
                  href={settings.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Watch live
                </a>
              </Button>
            </div>
          </div>

          <Separator className="lg:hidden" />

          {/* This week: active announcements + upcoming events (WEB-4) */}
          <div className="flex flex-col gap-5 lg:col-span-5 lg:gap-6">
            <h2 className="font-heading text-[24px] font-semibold leading-[1.25] text-primary text-left">
              This week
            </h2>

            {announcements.length > 0 ? (
              <div className="flex flex-col gap-3 rounded-md border border-border bg-surface p-5 text-left">
                <ul className="flex flex-col divide-y divide-border">
                  {announcements.map((item, idx) => (
                    <li
                      key={item.id}
                      className={idx === 0 ? "flex flex-col gap-1 pb-3" : "flex flex-col gap-1 py-3 last:pb-0"}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[15px] font-semibold leading-[1.35] text-primary">
                          {item.title}
                        </span>
                        <span className="shrink-0 text-[13px] font-semibold text-muted-foreground">
                          {item.dateLabel}
                        </span>
                      </div>
                      <p className="text-[15px] leading-[1.5] text-muted-foreground">
                        {item.summary}
                      </p>
                    </li>
                  ))}
                </ul>
                <div className="pt-1">
                  <Link
                    href="/announcements"
                    className="inline-flex min-h-11 items-center text-[15px] font-semibold text-primary underline underline-offset-4 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                  >
                    All announcements
                  </Link>
                </div>
              </div>
            ) : (
              <div className="rounded-md border border-border bg-surface p-5 text-left">
                <p className="text-[15px] leading-[1.5] text-muted-foreground">
                  No parish notices for this week.{" "}
                  <Link
                    href="/program"
                    className="font-semibold text-primary underline underline-offset-4"
                  >
                    See the weekly programme.
                  </Link>
                </p>
              </div>
            )}

            <div className="flex flex-col gap-2 border-t border-border pt-4 text-left">
              <h3 className="font-heading text-[20px] font-semibold leading-[1.3] text-primary">
                Upcoming events
              </h3>
              {upcomingEvents.length > 0 ? (
                <ul className="flex flex-col divide-y divide-border">
                  {upcomingEvents.map((evt) => (
                    <li key={evt.id} className="flex flex-col gap-0.5 py-2.5 first:pt-0">
                      <Link
                        href={`/events/${evt.slug}`}
                        className="text-[15px] font-semibold text-primary underline-offset-4 hover:underline"
                      >
                        {evt.title}
                      </Link>
                      <span className="text-[13px] font-semibold text-muted-foreground tabular-nums">
                        {formatDate(evt.date)}
                        {evt.time ? `, ${evt.time}` : ""}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[17px] leading-[1.6] text-muted-foreground">
                  No upcoming events.{" "}
                  <Link
                    href="/program"
                    className="text-primary underline underline-offset-4 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                  >
                    See the weekly programme.
                  </Link>
                </p>
              )}
            </div>
          </div>
        </section>

        <Separator />

        {/* 4 & 5. Vicar's welcome + Latest sermon */}
        <section
          aria-label="Vicar's welcome and latest sermon"
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          <div className="flex items-start gap-4 sm:gap-6 lg:col-span-6">
            <Image
              src={settings.vicarWelcome.image}
              alt={settings.vicarWelcome.imageAlt}
              width={433}
              height={577}
              sizes="(max-width: 640px) 96px, 140px"
              className="h-[120px] w-[96px] shrink-0 rounded-md border border-border bg-surface object-cover object-top sm:h-[175px] sm:w-[140px]"
            />
            <div className="flex flex-col gap-3 text-left">
              <blockquote className="text-[17px] leading-[1.6] text-foreground text-pretty">
                &ldquo;{settings.vicarWelcome.shortQuote}&rdquo;
              </blockquote>
              <p className="text-[15px] font-semibold leading-[1.35] text-primary">
                {settings.vicarWelcome.author}, {settings.vicarWelcome.role}
              </p>
              <div>
                <Link
                  href="/about-us"
                  className="inline-flex min-h-11 items-center text-[15px] font-semibold text-primary underline underline-offset-4 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                >
                  Read full message
                </Link>
              </div>
            </div>
          </div>

          <Separator className="lg:hidden" />

          <div className="flex flex-col gap-4 lg:col-span-6">
            <h2 className="font-heading text-[24px] font-semibold leading-[1.25] text-primary text-left">
              Latest sermon
            </h2>

            {latestSermon ? (
              <>
                <a
                  href={latestSermon.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-md border border-border bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <Image
                    src={latestSermon.thumbnail}
                    alt={latestSermon.thumbnailAlt}
                    width={853}
                    height={1280}
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="h-[200px] w-full object-cover object-[50%_18%] sm:h-[230px]"
                  />
                </a>

                <div className="flex flex-col gap-1 text-left">
                  <h3 className="font-heading text-[20px] font-semibold leading-[1.3] text-primary text-balance">
                    <a
                      href={latestSermon.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                    >
                      {latestSermon.title}
                    </a>
                  </h3>
                  <p className="text-[13px] font-semibold leading-[1.3] text-muted-foreground tabular-nums">
                    {formatDate(latestSermon.date)}
                    {latestSermon.speaker ? `, ${latestSermon.speaker}` : ""}
                  </p>
                </div>

                <div>
                  <Link
                    href="/sermons"
                    className="inline-flex min-h-11 items-center text-[15px] font-semibold text-primary underline underline-offset-4 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                  >
                    All sermons
                  </Link>
                </div>
              </>
            ) : (
              <p className="text-[15px] text-muted-foreground">
                No sermons published yet.{" "}
                <a
                  href={settings.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-4"
                >
                  Visit our YouTube channel.
                </a>
              </p>
            )}
          </div>
        </section>

        <Separator />

        {/* 6 & 7. Belong here + Give & Prayer */}
        <section
          aria-labelledby="belong-heading"
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          <div className="flex flex-col gap-4 lg:col-span-5">
            <h2
              id="belong-heading"
              className="font-heading text-[24px] font-semibold leading-[1.25] text-primary text-left"
            >
              Belong here
            </h2>

            <ul className="divide-y divide-border border-y border-border">
              <li>
                <Link
                  href="/ministries?category=fellowship"
                  className="flex min-h-12 items-center justify-between px-1 py-3 text-[17px] text-primary transition-colors duration-150 ease-out hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                >
                  <span>Fellowships</span>
                  <ChevronRight className="size-5 text-muted-foreground" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  href="/ministries?category=department"
                  className="flex min-h-12 items-center justify-between px-1 py-3 text-[17px] text-primary transition-colors duration-150 ease-out hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                >
                  <span>Departments</span>
                  <ChevronRight className="size-5 text-muted-foreground" aria-hidden="true" />
                </Link>
              </li>
            </ul>

            <div className="pt-1">
              <Button variant="default" asChild>
                <Link href="/join">Register as a member</Link>
              </Button>
            </div>
          </div>

          <Separator className="lg:hidden" />

          {/* Two panels of different visual weight: Give (surface) and Prayer (bordered white) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-6 lg:col-span-7 lg:items-stretch">
            <div className="flex flex-col items-start justify-between gap-5 rounded-md border border-border bg-surface p-6 text-left sm:col-span-7">
              <div className="flex flex-col gap-2">
                <h2 className="font-heading text-[24px] font-semibold leading-[1.25] text-primary">
                  Give
                </h2>
                <p className="text-[15px] leading-[1.5] text-muted-foreground">
                  {settings.givingCallout}
                </p>
              </div>
              <Button variant="accent" asChild>
                <Link href="/giving">Ways to give</Link>
              </Button>
            </div>

            <div className="flex flex-col items-start justify-between gap-5 rounded-md border border-border bg-background p-5 text-left sm:col-span-5 sm:p-6">
              <h2 className="font-heading text-[20px] font-semibold leading-[1.3] text-primary">
                Prayer
              </h2>
              <Button variant="secondary" asChild>
                <Link href="/contact-us#prayer">Send a prayer request</Link>
              </Button>
            </div>
          </div>
        </section>

        <Separator />

        {/* 8. Location and click-to-load map facade */}
        <section
          aria-label="Church location and directions"
          className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center lg:gap-6"
        >
          <div className="lg:col-span-9">
            <MapFacade
              embedUrl={settings.mapEmbedUrl}
              churchName={settings.churchName}
              address={settings.address}
            />
          </div>

          <div className="flex flex-col items-start gap-4 text-left lg:col-span-3">
            <p className="text-[15px] leading-[1.5] text-foreground">{settings.address}</p>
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
        </section>
      </div>
    </>
  );
}
