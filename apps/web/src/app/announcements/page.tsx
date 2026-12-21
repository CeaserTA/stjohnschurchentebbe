import type { Metadata } from "next";
import Link from "next/link";
import { Empty, EmptyDescription, EmptyTitle } from "@stjohns/ui";
import { getAnnouncements } from "@/lib/content";

export const metadata: Metadata = {
  title: "Announcements",
  description:
    "Current parish notices and weekly announcements from St. John's Parish Church, Entebbe.",
  alternates: {
    canonical: "/announcements",
  },
};

export default async function AnnouncementsPage() {
  // Only current notices are shown — past-dated notices are excluded automatically.
  const announcements = await getAnnouncements({ activeOnly: true });

  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 py-6 md:px-8 md:py-12">
      <div className="flex max-w-[780px] flex-col gap-8 text-left">
        <section className="flex flex-col gap-1.5">
          <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary lg:text-[36px]">
            Announcements
          </h1>
          <p className="text-[15px] leading-[1.6] text-muted-foreground lg:text-[17px]">
            Current parish notices, newest first.
          </p>
        </section>

        {announcements.length > 0 ? (
          <ul className="divide-y divide-border border-y border-border">
            {announcements.map((item) => (
              <li
                key={item.id}
                className="grid grid-cols-1 items-baseline gap-1.5 py-5 lg:grid-cols-12 lg:gap-6 lg:py-6"
              >
                <div className="lg:col-span-3">
                  <span className="text-[13px] font-semibold leading-[1.3] text-muted-foreground">
                    {item.dateLabel}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5 lg:col-span-9">
                  <h2 className="font-heading text-[18px] font-semibold leading-[1.35] text-primary lg:text-[20px]">
                    {item.title}
                  </h2>
                  <p className="text-[15px] leading-[1.6] text-foreground lg:text-[17px]">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <Empty>
            <EmptyTitle>No current announcements</EmptyTitle>
            <EmptyDescription>
              There are no current parish notices right now.{" "}
              <Link
                href="/program"
                className="font-semibold text-primary underline underline-offset-4 hover:text-primary-dark"
              >
                See the weekly programme.
              </Link>
            </EmptyDescription>
          </Empty>
        )}
      </div>
    </div>
  );
}
