import type { Metadata } from "next";
import Link from "next/link";
import type { WeeklyScheduleItem } from "@stjohns/shared";
import { Empty, EmptyDescription, EmptyTitle, Separator } from "@stjohns/ui";
import { getAnnouncements, getProgramme, getSettings } from "@/lib/content";
import { SundayServiceList } from "@/components/sections/sunday-service-list";
import { TodayMark } from "@/components/sections/today-mark";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Weekly programme",
  description:
    "Sunday worship services, Sunday School, and weekly prayer and fellowship schedule at St. John's Parish Church, Entebbe.",
  alternates: {
    canonical: "/program",
  },
};

function groupByDay(items: WeeklyScheduleItem[]): Array<{ day: string; items: WeeklyScheduleItem[] }> {
  const groups = new Map<string, WeeklyScheduleItem[]>();
  for (const item of items) {
    const existing = groups.get(item.day);
    if (existing) {
      existing.push(item);
    } else {
      groups.set(item.day, [item]);
    }
  }
  return Array.from(groups.entries()).map(([day, dayItems]) => ({ day, items: dayItems }));
}

export default async function ProgrammePage() {
  const [settings, programme, announcements] = await Promise.all([
    getSettings(),
    getProgramme(),
    getAnnouncements({ activeOnly: true }),
  ]);

  const dayGroups = groupByDay(programme.weeklySchedule);
  const datedCurrentAnnouncements = announcements.filter((a) => Boolean(a.date));

  return (
    <>
      {datedCurrentAnnouncements.map((item) => (
        <JsonLd
          key={item.id}
          data={{
            "@context": "https://schema.org",
            "@type": "Event",
            name: item.title,
            startDate: item.date,
            description: item.summary,
            location: {
              "@type": "Place",
              name: settings.churchName,
              address: settings.address,
            },
          }}
        />
      ))}

      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-10 px-4 py-6 md:px-8 md:py-12 lg:gap-12">
        <section className="flex flex-col gap-2 text-left">
          <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary lg:text-[36px]">
            Weekly programme
          </h1>
        </section>

        {/* Readable timetable grouped by day (no card grid) */}
        <div className="flex flex-col gap-6 lg:gap-0 lg:divide-y lg:divide-border lg:border-y lg:border-border">
          {/* Sunday services (highlighted primary worship day) */}
          <section
            aria-labelledby="day-sunday"
            className="flex flex-col gap-3 rounded-md border border-border bg-surface p-4 lg:grid lg:grid-cols-12 lg:items-baseline lg:gap-6 lg:rounded-none lg:border-0 lg:px-4 lg:py-6"
          >
            <div className="flex items-baseline justify-between gap-3 lg:col-span-4 lg:justify-start">
              <h2
                id="day-sunday"
                className="font-heading text-[20px] font-semibold leading-[1.3] text-primary"
              >
                Sunday
              </h2>
              <TodayMark dayLabel="Sunday" />
            </div>
            <div className="lg:col-span-8">
              <SundayServiceList
                services={programme.sundayServices}
                showEndTime
                className="border-b-0 border-t border-border lg:border-t-0"
              />
            </div>
          </section>

          {/* Monday through Saturday */}
          {dayGroups.map(({ day, items }) => (
            <section
              key={day}
              aria-labelledby={`day-${day.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              className="flex flex-col gap-2 lg:grid lg:grid-cols-12 lg:items-baseline lg:gap-6 lg:px-4 lg:py-6"
            >
              <div className="flex items-baseline justify-between gap-3 lg:col-span-4 lg:justify-start">
                <h2
                  id={`day-${day.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="font-heading text-[20px] font-semibold leading-[1.3] text-primary"
                >
                  {day}
                </h2>
                <TodayMark dayLabel={day} />
              </div>

              <ul className="divide-y divide-border border-y border-border lg:col-span-8 lg:border-y-0">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-baseline justify-between gap-4 py-3.5 lg:py-2.5"
                  >
                    <span className="shrink-0 text-[15px] font-semibold leading-[1.3] text-foreground tabular-nums">
                      {item.time}
                    </span>
                    <div className="flex flex-col items-end text-right">
                      <span className="text-[15px] leading-[1.5] text-foreground lg:text-[17px]">
                        {item.title}
                      </span>
                      <span className="text-[14px] leading-[1.4] text-muted-foreground">
                        {item.audience}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <Separator />

        {/* Current announcements (never past-dated notices) */}
        <section aria-labelledby="current-notices-heading" className="flex flex-col gap-5 text-left">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2
              id="current-notices-heading"
              className="font-heading text-[24px] font-semibold leading-[1.25] text-primary"
            >
              Current announcements
            </h2>
            <Link
              href="/announcements"
              className="inline-flex min-h-11 items-center text-[15px] font-semibold text-primary underline underline-offset-4 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            >
              All announcements
            </Link>
          </div>

          {announcements.length > 0 ? (
            <ul className="divide-y divide-border border-y border-border">
              {announcements.map((item) => (
                <li
                  key={item.id}
                  className="grid grid-cols-1 items-baseline gap-1.5 py-5 lg:grid-cols-12 lg:gap-6"
                >
                  <span className="text-[13px] font-semibold text-muted-foreground lg:col-span-3">
                    {item.dateLabel}
                  </span>
                  <div className="flex flex-col gap-1 lg:col-span-9">
                    <h3 className="font-heading text-[18px] font-semibold leading-[1.35] text-primary lg:text-[20px]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-foreground lg:text-[17px]">
                      {item.summary}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>
              <EmptyTitle>No current notices</EmptyTitle>
              <EmptyDescription>
                There are no current parish announcements. Check back before Sunday worship.
              </EmptyDescription>
            </Empty>
          )}
        </section>
      </div>
    </>
  );
}
