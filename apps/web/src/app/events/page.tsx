import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, MapPin } from "lucide-react";
import { formatDate } from "@stjohns/shared";
import { Button, Empty, EmptyDescription, EmptyTitle } from "@stjohns/ui";
import { getEvents } from "@/lib/content";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming and past parish events at St. John's Parish Church, Entebbe, Uganda.",
  alternates: {
    canonical: "/events",
  },
};

interface EventsPageProps {
  searchParams: Promise<{ tab?: string }>;
}

export default async function EventsPage({ searchParams }: EventsPageProps) {
  const { tab } = await searchParams;
  const activeTab: "upcoming" | "past" = tab === "past" ? "past" : "upcoming";

  const [upcoming, past] = await Promise.all([
    getEvents("upcoming"),
    getEvents("past"),
  ]);

  const displayed = activeTab === "past" ? past : upcoming;

  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 py-6 md:px-8 md:py-12">
      <div className="flex flex-col gap-8 text-left">
        <header className="flex max-w-[680px] flex-col gap-2">
          <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary text-balance lg:text-[36px]">
            Events
          </h1>
          <p className="text-[17px] leading-[1.6] text-muted-foreground text-pretty">
            Special parish gatherings, thanksgiving services, and fellowship events at
            St. John&apos;s Parish Church, Entebbe.
          </p>
        </header>

        <nav
          aria-label="Filter events"
          className="flex items-center gap-6 border-b border-border"
        >
          <Link
            href="/events"
            aria-current={activeTab === "upcoming" ? "page" : undefined}
            className={`inline-flex min-h-11 items-center gap-2 border-b-2 pb-2 text-[15px] font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
              activeTab === "upcoming"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-primary"
            }`}
          >
            <span>Upcoming</span>
            <span className="tabular-nums text-[13px] font-normal">
              ({upcoming.length})
            </span>
          </Link>
          <Link
            href="/events?tab=past"
            aria-current={activeTab === "past" ? "page" : undefined}
            className={`inline-flex min-h-11 items-center gap-2 border-b-2 pb-2 text-[15px] font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
              activeTab === "past"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-primary"
            }`}
          >
            <span>Past</span>
            <span className="tabular-nums text-[13px] font-normal">
              ({past.length})
            </span>
          </Link>
        </nav>

        {displayed.length === 0 ? (
          <Empty className="max-w-[680px]">
            <EmptyTitle>
              {activeTab === "upcoming"
                ? "No upcoming events are listed yet"
                : "No past events are archived yet"}
            </EmptyTitle>
            <EmptyDescription>
              {activeTab === "upcoming"
                ? "Weekly Sunday services and midweek fellowships continue every week. See the weekly programme for times, or view our past parish events."
                : "Past parish events will be archived here once they have taken place."}
            </EmptyDescription>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild>
                <Link href="/program">See the weekly programme</Link>
              </Button>
              {activeTab === "upcoming" && past.length > 0 ? (
                <Button asChild variant="secondary">
                  <Link href="/events?tab=past">View past events</Link>
                </Button>
              ) : null}
            </div>
          </Empty>
        ) : (
          <ul className="divide-y divide-border border-y border-border">
            {displayed.map((event) => (
              <li
                key={event.id}
                className="flex flex-col gap-4 py-6 md:flex-row md:items-start md:justify-between md:gap-8"
              >
                <div className="flex max-w-[680px] flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-foreground tabular-nums">
                      <Calendar className="size-4 text-primary" aria-hidden="true" />
                      <time dateTime={event.date}>{formatDate(event.date)}</time>
                    </span>
                    {event.time ? (
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Clock className="size-4 text-primary" aria-hidden="true" />
                        <span>{event.time}</span>
                      </span>
                    ) : null}
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-4 text-primary" aria-hidden="true" />
                      <span>{event.location}</span>
                    </span>
                  </div>

                  <h2 className="font-heading text-[20px] font-semibold leading-[1.3] text-primary">
                    <Link
                      href={`/events/${event.slug}`}
                      className="hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                    >
                      {event.title}
                    </Link>
                  </h2>

                  <p className="text-[15px] leading-[1.55] text-foreground text-pretty">
                    {event.summary}
                  </p>
                </div>

                <div className="shrink-0">
                  <Button asChild variant="secondary">
                    <Link href={`/events/${event.slug}`}>
                      {event.status === "upcoming" ? "Details and register" : "View details"}
                    </Link>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
