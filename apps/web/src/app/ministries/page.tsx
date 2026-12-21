import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { MinistryCategory } from "@stjohns/shared";
import { cn } from "@stjohns/ui";
import { getMinistries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Ministries",
  description:
    "Leadership, departments, and fellowships serving St. John's Parish Church, Entebbe.",
  alternates: {
    canonical: "/ministries",
  },
};

type FilterKey = "fellowship" | "department" | "leadership" | "all";

const TABS: Array<{ key: FilterKey; label: string; category?: MinistryCategory }> = [
  { key: "fellowship", label: "Fellowships", category: "FELLOWSHIP" },
  { key: "department", label: "Departments", category: "DEPARTMENT" },
  { key: "leadership", label: "Leadership", category: "LEADERSHIP" },
  { key: "all", label: "All" },
];

function resolveFilter(raw?: string): FilterKey {
  const normalized = raw?.trim().toLowerCase();
  if (normalized === "leadership") return "leadership";
  if (normalized === "department" || normalized === "departments") return "department";
  if (normalized === "all") return "all";
  return "fellowship";
}

interface MinistriesPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function MinistriesPage({ searchParams }: MinistriesPageProps) {
  const params = await searchParams;
  const activeKey = resolveFilter(params.category);
  const activeTab = TABS.find((t) => t.key === activeKey) ?? TABS[0]!;

  const [allMinistries, visibleMinistries] = await Promise.all([
    getMinistries(),
    getMinistries(activeTab.category),
  ]);

  const counts: Record<FilterKey, number> = {
    fellowship: allMinistries.filter((m) => m.category === "FELLOWSHIP").length,
    department: allMinistries.filter((m) => m.category === "DEPARTMENT").length,
    leadership: allMinistries.filter((m) => m.category === "LEADERSHIP").length,
    all: allMinistries.length,
  };

  return (
    <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-8 px-4 py-6 md:px-8 md:py-12 lg:gap-10">
      <section className="flex flex-col gap-2 text-left">
        <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary lg:text-[36px]">
          Ministries
        </h1>
        <p className="max-w-prose text-[15px] leading-[1.6] text-muted-foreground lg:text-[17px]">
          Find a fellowship to join or learn about the departments and leadership serving our
          parish.
        </p>
      </section>

      {/* Crawlable category tabs matching ministries_desktop.html */}
      <nav
        aria-label="Ministry categories"
        className="flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-border sm:gap-x-8"
      >
        {TABS.map((tab) => {
          const isActive = tab.key === activeKey;
          const href =
            tab.key === "fellowship" ? "/ministries" : `/ministries?category=${tab.key}`;
          return (
            <Link
              key={tab.key}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 shrink-0 items-center gap-1.5 border-b-2 py-3 text-[15px] font-semibold leading-[1.3] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                isActive
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-primary",
              )}
            >
              <span>{tab.label}</span>
              <span className="text-[13px] font-normal text-muted-foreground tabular-nums">
                ({counts[tab.key]})
              </span>
            </Link>
          );
        })}
      </nav>

      <ul className="divide-y divide-border border-b border-border">
        {visibleMinistries.map((ministry) => (
          <li key={ministry.slug}>
            <Link
              href={`/ministries/${ministry.slug}`}
              className="grid grid-cols-1 items-baseline gap-1.5 px-1 py-5 text-left transition-colors duration-150 ease-out hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset lg:grid-cols-12 lg:gap-6 lg:px-2"
            >
              <span className="font-heading text-[18px] font-semibold leading-[1.35] text-primary lg:col-span-4 lg:text-[20px]">
                {ministry.name}
              </span>
              <span className="flex flex-col gap-0.5 lg:col-span-7">
                <span className="text-[15px] leading-[1.55] text-foreground lg:text-[17px]">
                  {ministry.tagline}
                </span>
                {ministry.leader ? (
                  <span className="text-[14px] text-muted-foreground">
                    Led by {ministry.leader}
                  </span>
                ) : null}
              </span>
              <span className="hidden justify-end lg:col-span-1 lg:flex">
                <ChevronRight className="size-5 text-muted-foreground" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
