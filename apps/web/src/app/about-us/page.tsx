import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Separator } from "@stjohns/ui";
import { getAboutContent, getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "About our church",
  description:
    "Our mission, message from the Vicar, and over a century of Anglican witness at St. John's Parish Church, Entebbe since 1908.",
  alternates: {
    canonical: "/about-us",
  },
};

export default async function AboutPage() {
  const [settings, about] = await Promise.all([getSettings(), getAboutContent()]);

  return (
    <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-12 px-4 py-6 md:px-8 md:py-12 lg:gap-16">
      {/* Row 1: Heading + Mission */}
      <section
        aria-labelledby="about-heading"
        className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start lg:gap-12"
      >
        <div className="lg:col-span-5">
          <h1
            id="about-heading"
            className="font-heading text-[28px] font-semibold leading-[1.2] text-primary text-left lg:text-[36px]"
          >
            About our church
          </h1>
        </div>
        <div className="flex flex-col gap-4 lg:col-span-7">
          <p className="max-w-prose text-[17px] leading-[1.6] text-foreground text-left text-pretty">
            {about.mission}
          </p>
          <p className="max-w-prose text-[15px] leading-[1.6] text-muted-foreground text-left text-pretty">
            {about.parishMessage}
          </p>
        </div>
      </section>

      <Separator />

      {/* Row 2: Vicar's welcome + History timeline */}
      <section
        aria-label="Vicar's message and parish history"
        className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
      >
        {/* Vicar's full message */}
        <div className="flex flex-col gap-5 lg:col-span-6">
          <div className="flex items-start gap-4 sm:gap-6">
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
                &ldquo;{settings.vicarWelcome.quote}&rdquo;
              </blockquote>
              <p className="text-[15px] font-semibold leading-[1.35] text-primary">
                {settings.vicarWelcome.author}, {settings.vicarWelcome.role}
              </p>
            </div>
          </div>

          <div className="rounded-md border border-border bg-surface p-5 text-left">
            <p className="text-[15px] italic leading-[1.6] text-foreground">
              &ldquo;{settings.vicarWelcome.scripture}&rdquo;
            </p>
            <p className="mt-1.5 text-[13px] font-semibold text-muted-foreground">
              {settings.vicarWelcome.scriptureRef}
            </p>
          </div>
        </div>

        <Separator className="lg:hidden" />

        {/* History vertical timeline (#history target for /history redirect) */}
        <div id="history" className="flex flex-col gap-5 lg:col-span-6">
          <div className="flex flex-col gap-1.5 text-left">
            <h2 className="font-heading text-[24px] font-semibold leading-[1.25] text-primary">
              History
            </h2>
            <p className="text-[15px] leading-[1.5] text-muted-foreground">
              {about.historyHeading}. {about.historyIntro}
            </p>
          </div>

          <div className="overflow-hidden rounded-md border border-border bg-surface">
            <Image
              src={about.historyImage}
              alt={about.historyImageAlt}
              width={1280}
              height={853}
              sizes="(max-width: 1024px) 100vw, 520px"
              className="h-[200px] w-full object-cover object-center sm:h-[220px]"
            />
          </div>

          {/* TODO(TBC: Q-16): History counters hidden until parish supplies verified figures */}
          <ol className="flex flex-col gap-5 border-l border-border pl-6 text-left">
            {about.timeline.map((milestone) => (
              <li key={milestone.year} className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold leading-[1.3] text-primary tabular-nums">
                  {milestone.year}
                </span>
                <div className="rounded-md border border-border bg-surface p-4">
                  <p className="text-[15px] leading-[1.55] text-foreground">
                    {milestone.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Separator />

      {/* Row 3: Links to Team and Gallery */}
      <section aria-label="Explore more about our parish">
        {/* Desktop bordered tiles */}
        <div className="hidden grid-cols-2 gap-8 sm:grid">
          <Link
            href="/team"
            className="flex min-h-16 items-center justify-between rounded-md border border-border bg-background px-5 py-5 text-primary transition-colors duration-150 ease-out hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <span className="font-heading text-[20px] font-semibold leading-[1.3]">
              Our team
            </span>
            <ChevronRight className="size-5 text-muted-foreground" aria-hidden="true" />
          </Link>
          <Link
            href="/gallery"
            className="flex min-h-16 items-center justify-between rounded-md border border-border bg-background px-5 py-5 text-primary transition-colors duration-150 ease-out hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <span className="font-heading text-[20px] font-semibold leading-[1.3]">
              Gallery
            </span>
            <ChevronRight className="size-5 text-muted-foreground" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile divided list matching about_us_mobile.html */}
        <ul className="divide-y divide-border border-y border-border sm:hidden">
          <li>
            <Link
              href="/team"
              className="flex min-h-12 items-center justify-between px-1 py-3 text-[17px] text-primary transition-colors duration-150 ease-out hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
            >
              <span>Our team</span>
              <ChevronRight className="size-5 text-muted-foreground" aria-hidden="true" />
            </Link>
          </li>
          <li>
            <Link
              href="/gallery"
              className="flex min-h-12 items-center justify-between px-1 py-3 text-[17px] text-primary transition-colors duration-150 ease-out hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
            >
              <span>Gallery</span>
              <ChevronRight className="size-5 text-muted-foreground" aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
