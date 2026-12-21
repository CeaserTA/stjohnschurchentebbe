import type { Metadata } from "next";
import Image from "next/image";
import { Play } from "lucide-react";
import { formatDate } from "@stjohns/shared";
import { Button, Empty, EmptyDescription, EmptyTitle, Separator } from "@stjohns/ui";
import { getSermons, getSettings } from "@/lib/content";
import { SermonVideoFacade } from "@/components/sections/sermon-video-facade";
import { SermonFilters } from "@/components/sections/sermon-filters";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Sermons",
  description:
    "Recorded Sunday sermons and online worship from St. John's Parish Church, Entebbe.",
  alternates: {
    canonical: "/sermons",
  },
};

interface SermonsPageProps {
  searchParams: Promise<{ year?: string; series?: string }>;
}

export default async function SermonsPage({ searchParams }: SermonsPageProps) {
  const params = await searchParams;
  const [settings, allSermons] = await Promise.all([getSettings(), getSermons()]);

  const years = Array.from(new Set(allSermons.map((s) => s.date.slice(0, 4)))).sort((a, b) =>
    b.localeCompare(a),
  );
  const seriesList = Array.from(
    new Set(allSermons.map((s) => s.series).filter((s): s is string => Boolean(s))),
  ).sort();

  const selectedYear = params.year && years.includes(params.year) ? params.year : "all";
  const selectedSeries =
    params.series && seriesList.includes(params.series) ? params.series : "all";

  const filtered = allSermons.filter((sermon) => {
    if (selectedYear !== "all" && !sermon.date.startsWith(selectedYear)) return false;
    if (selectedSeries !== "all" && sermon.series !== selectedSeries) return false;
    return true;
  });

  const featured = allSermons[0] ?? null;
  const isFiltered = selectedYear !== "all" || selectedSeries !== "all";
  const archiveList = isFiltered
    ? filtered
    : filtered.filter((s) => !featured || s.id !== featured.id);

  const siteUrl = process.env.WEB_URL || "https://stjohnschurchentebbe.com";

  return (
    <>
      {featured ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: featured.title,
            description: `${featured.title} — sermon from ${settings.churchName}`,
            thumbnailUrl: `${siteUrl}${featured.thumbnail}`,
            uploadDate: featured.date,
            contentUrl: featured.youtubeUrl,
          }}
        />
      ) : null}

      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-10 px-4 py-6 md:px-8 md:py-12 lg:gap-12">
        <section className="flex flex-col gap-2 text-left">
          <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary lg:text-[36px]">
            Sermons
          </h1>
        </section>

        {/* Featured latest sermon */}
        {featured ? (
          <section
            aria-label="Latest sermon"
            className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10"
          >
            <div className="lg:col-span-7">
              <SermonVideoFacade
                title={featured.title}
                thumbnail={featured.thumbnail}
                thumbnailAlt={featured.thumbnailAlt}
                youtubeUrl={featured.youtubeUrl}
                isChannelFallback={featured.isChannelFallback}
              />
            </div>

            <div className="flex flex-col items-start gap-3 text-left lg:col-span-5">
              <h2 className="font-heading text-[22px] font-semibold leading-[1.25] text-primary text-balance lg:text-[24px]">
                {featured.title}
              </h2>
              <p className="text-[14px] font-semibold leading-[1.3] text-muted-foreground tabular-nums">
                {formatDate(featured.date)}
                {featured.speaker ? `, ${featured.speaker}` : ""}
              </p>
              {featured.scripture ? (
                <p className="text-[15px] text-muted-foreground">{featured.scripture}</p>
              ) : null}

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button variant="default" asChild>
                  <a
                    href={featured.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Play aria-hidden="true" />
                    Play sermon
                  </a>
                </Button>
                <a
                  href={settings.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-[15px] font-semibold text-primary underline underline-offset-4 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                >
                  Watch live
                </a>
              </div>
            </div>
          </section>
        ) : null}

        <Separator />

        {/* Archive filters + list */}
        <section aria-label="Sermon archive" className="flex flex-col gap-6">
          <SermonFilters
            years={years}
            seriesList={seriesList}
            selectedYear={selectedYear}
            selectedSeries={selectedSeries}
          />

          {archiveList.length > 0 ? (
            <ul className="divide-y divide-border border-y border-border">
              {archiveList.map((sermon) => (
                <li key={sermon.id}>
                  <a
                    href={sermon.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 px-1 py-5 text-left transition-colors duration-150 ease-out hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:gap-6 sm:px-2"
                  >
                    <div className="h-[78px] w-[112px] shrink-0 overflow-hidden rounded-sm border border-border bg-surface sm:h-[88px] sm:w-[140px]">
                      <Image
                        src={sermon.thumbnail}
                        alt={sermon.thumbnailAlt}
                        width={280}
                        height={176}
                        sizes="140px"
                        className="size-full object-cover object-[50%_18%]"
                      />
                    </div>
                    <div className="flex min-w-0 flex-col gap-1">
                      <h3 className="font-heading text-[18px] font-semibold leading-[1.3] text-primary sm:text-[20px]">
                        {sermon.title}
                      </h3>
                      <span className="text-[13px] font-semibold leading-[1.3] text-muted-foreground tabular-nums">
                        {formatDate(sermon.date)}
                        {sermon.speaker ? `, ${sermon.speaker}` : ""}
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>
              <EmptyTitle>No sermons match this filter</EmptyTitle>
              <EmptyDescription>
                Choose another year or watch full recordings on our YouTube channel.
              </EmptyDescription>
            </Empty>
          )}
        </section>
      </div>
    </>
  );
}
