import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import type { MinistryCategory } from "@stjohns/shared";
import { Button } from "@stjohns/ui";
import { getMinistries, getMinistryBySlug } from "@/lib/content";

const CATEGORY_LABELS: Record<MinistryCategory, { label: string; query: string }> = {
  FELLOWSHIP: { label: "Fellowship", query: "fellowship" },
  DEPARTMENT: { label: "Department", query: "department" },
  LEADERSHIP: { label: "Leadership", query: "leadership" },
};

interface MinistryDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const ministries = await getMinistries();
  return ministries.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: MinistryDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const ministry = await getMinistryBySlug(slug);
  if (!ministry) {
    return { title: "Ministry not found" };
  }
  return {
    title: ministry.name,
    description: `${ministry.name} — ${ministry.tagline} at St. John's Parish Church, Entebbe.`,
    alternates: {
      canonical: `/ministries/${ministry.slug}`,
    },
  };
}

export default async function MinistryDetailPage({ params }: MinistryDetailPageProps) {
  const { slug } = await params;
  const ministry = await getMinistryBySlug(slug);
  if (!ministry) {
    notFound();
  }

  const categoryInfo = CATEGORY_LABELS[ministry.category];
  const backHref =
    categoryInfo.query === "fellowship"
      ? "/ministries"
      : `/ministries?category=${categoryInfo.query}`;

  return (
    <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-10 px-4 py-6 md:px-8 md:py-12 lg:gap-12">
      <div className="flex flex-col gap-3 text-left">
        <Link
          href={backHref}
          className="inline-flex min-h-11 w-fit items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
        >
          <ArrowLeft className="size-[18px]" aria-hidden="true" />
          <span>Ministries</span>
        </Link>

        <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary lg:text-[36px]">
          {ministry.name}
        </h1>
        <p className="max-w-prose text-[17px] leading-[1.6] text-foreground">
          {ministry.tagline}
        </p>
      </div>

      <div
        className={
          ministry.image
            ? "grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12"
            : "max-w-[680px]"
        }
      >
        {ministry.image ? (
          <div className="overflow-hidden rounded-md border border-border bg-surface lg:col-span-7">
            <Image
              src={ministry.image}
              alt={`${ministry.name} at St. John's Parish Church, Entebbe`}
              width={1080}
              height={720}
              priority
              sizes="(max-width: 1024px) 100vw, 620px"
              className="h-[240px] w-full object-cover object-top sm:h-[340px]"
            />
          </div>
        ) : null}

        <div
          className={
            ministry.image
              ? "flex flex-col items-start gap-6 text-left lg:col-span-5"
              : "flex flex-col items-start gap-6 text-left"
          }
        >
          {ministry.description ? (
            <p className="text-[17px] leading-[1.6] text-foreground text-pretty">
              {ministry.description}
            </p>
          ) : null}

          <dl className="w-full divide-y divide-border border-y border-border">
            <div className="flex flex-col gap-1 py-4">
              <dt className="text-[13px] font-semibold leading-[1.3] text-muted-foreground">
                Group
              </dt>
              <dd className="text-[17px] leading-[1.5] text-foreground">
                {categoryInfo.label}
              </dd>
            </div>

            {ministry.meetingTime ? (
              <div className="flex flex-col gap-1 py-4">
                <dt className="text-[13px] font-semibold leading-[1.3] text-muted-foreground">
                  Meeting time
                </dt>
                <dd className="text-[17px] leading-[1.5] text-foreground">
                  {ministry.meetingTime}
                </dd>
              </div>
            ) : null}

            {ministry.leader ? (
              <div className="flex flex-col gap-1 py-4">
                <dt className="text-[13px] font-semibold leading-[1.3] text-muted-foreground">
                  Leader
                </dt>
                <dd className="text-[17px] leading-[1.5] text-foreground">
                  {ministry.leader}
                </dd>
              </div>
            ) : null}
          </dl>

          {/* TODO(TBC: Q-22): Fellowships are joinable; leadership & departments coordinated through office */}
          {ministry.joinable ? (
            <Button variant="default" asChild>
              <Link href={`/join?ministry=${ministry.slug}`}>Register your interest</Link>
            </Button>
          ) : (
            <div className="flex flex-col items-start gap-3">
              <p className="text-[15px] leading-[1.5] text-muted-foreground">
                Leadership offices and parish departments are coordinated through the Parish
                Council and Parish Office.
              </p>
              <Button variant="secondary" asChild>
                <Link href="/contact-us">Contact the office</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
