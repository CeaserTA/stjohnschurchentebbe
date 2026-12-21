import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, MapPin } from "lucide-react";
import { formatDate } from "@stjohns/shared";
import { Button } from "@stjohns/ui";
import { getEventBySlug, getEvents, getSettings } from "@/lib/content";
import { JsonLd } from "@/components/seo/json-ld";
import { EventRegistrationForm } from "@/components/events/event-registration-form";

interface EventDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const events = await getEvents();
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: EventDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) {
    return { title: "Event not found" };
  }
  return {
    title: event.title,
    description: event.summary,
    alternates: {
      canonical: `/events/${event.slug}`,
    },
    openGraph: {
      title: event.title,
      description: event.summary,
      type: "website",
    },
  };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { slug } = await params;
  const [event, settings] = await Promise.all([
    getEventBySlug(slug),
    getSettings(),
  ]);

  if (!event) {
    notFound();
  }

  const siteUrl = process.env.WEB_URL || "https://stjohnschurchentebbe.com";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: event.title,
          startDate: event.date,
          eventStatus:
            event.status === "upcoming"
              ? "https://schema.org/EventScheduled"
              : "https://schema.org/EventCompleted",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          location: {
            "@type": "Place",
            name: event.location,
            address: settings.address,
          },
          organizer: {
            "@type": "Organization",
            name: settings.churchName,
            url: siteUrl,
          },
          description: event.summary,
        }}
      />

      <div className="mx-auto w-full max-w-[1120px] px-4 py-6 md:px-8 md:py-12">
        <div className="flex max-w-[720px] flex-col gap-8 text-left">
          <div>
            <Link
              href={event.status === "past" ? "/events?tab=past" : "/events"}
              className="inline-flex min-h-11 w-fit items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            >
              <ArrowLeft className="size-[18px]" aria-hidden="true" />
              <span>All events</span>
            </Link>
          </div>

          <header className="flex flex-col gap-3">
            <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary text-balance lg:text-[36px]">
              {event.title}
            </h1>

            <dl className="flex flex-col gap-2 border-y border-border py-4 text-[15px] text-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <dt className="sr-only">Date</dt>
                <dd className="font-semibold tabular-nums">
                  <time dateTime={event.date}>{formatDate(event.date)}</time>
                </dd>
              </div>
              {event.time ? (
                <div className="flex items-center gap-2">
                  <Clock className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  <dt className="sr-only">Time</dt>
                  <dd className="tabular-nums">{event.time}</dd>
                </div>
              ) : null}
              <div className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <dt className="sr-only">Location</dt>
                <dd>{event.location}</dd>
              </div>
            </dl>
          </header>

          <div className="max-w-[65ch]">
            <p className="text-[17px] leading-[1.65] text-foreground text-pretty">
              {event.summary}
            </p>
          </div>

          {event.status === "upcoming" ? (
            <EventRegistrationForm eventSlug={event.slug} eventTitle={event.title} />
          ) : (
            <section className="flex flex-col gap-4 rounded-md border border-border bg-surface p-6">
              <h2 className="font-heading text-[20px] font-semibold leading-[1.3] text-primary">
                This event has taken place
              </h2>
              <p className="text-[15px] leading-[1.55] text-foreground text-pretty">
                Thank you to everyone who joined us. See our weekly programme or parish
                announcements for what is coming up next.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button asChild>
                  <Link href="/program">Weekly programme</Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link href="/announcements">Parish announcements</Link>
                </Button>
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
