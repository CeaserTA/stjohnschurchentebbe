import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { formatPhoneDisplay } from "@stjohns/shared";
import { Button } from "@stjohns/ui";
import { getSacramentBySlug, getSacraments, getSettings } from "@/lib/content";

interface SacramentDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const sacraments = await getSacraments();
  return sacraments.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: SacramentDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const sacrament = await getSacramentBySlug(slug);
  if (!sacrament) {
    return { title: "Sacrament not found" };
  }
  return {
    title: sacrament.name,
    description: sacrament.summary,
    alternates: {
      canonical: `/sacraments/${sacrament.slug}`,
    },
  };
}

export default async function SacramentDetailPage({ params }: SacramentDetailPageProps) {
  const { slug } = await params;
  const [sacrament, settings] = await Promise.all([getSacramentBySlug(slug), getSettings()]);
  if (!sacrament) {
    notFound();
  }

  const primaryPhone = settings.phones[0] ?? "+256755094626";

  return (
    <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-10 px-4 py-6 md:px-8 md:py-12 lg:gap-12">
      <div className="flex flex-col gap-3 text-left">
        <Link
          href="/sacraments"
          className="inline-flex min-h-11 w-fit items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
        >
          <ArrowLeft className="size-[18px]" aria-hidden="true" />
          <span>Sacraments</span>
        </Link>

        <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary lg:text-[36px]">
          {sacrament.name}
        </h1>
      </div>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-8 text-left lg:col-span-8">
          <div className="overflow-hidden rounded-md border border-border bg-surface">
            <Image
              src={sacrament.image}
              alt={sacrament.imageAlt}
              width={1080}
              height={720}
              priority
              sizes="(max-width: 1024px) 100vw, 720px"
              className="h-[220px] w-full object-cover object-[50%_20%] sm:h-[320px]"
            />
          </div>

          <section className="flex flex-col gap-2">
            <h2 className="font-heading text-[20px] font-semibold leading-[1.3] text-primary">
              What it is
            </h2>
            <p className="max-w-prose text-[17px] leading-[1.6] text-foreground text-pretty">
              {sacrament.whatItIs}
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-heading text-[20px] font-semibold leading-[1.3] text-primary">
              What you need
            </h2>
            <div className="rounded-md border border-border bg-surface p-5 sm:p-6">
              <ul className="flex list-disc flex-col gap-2 pl-5 text-[15px] leading-[1.6] text-foreground">
                {sacrament.requirements.map((req) => (
                  <li key={req}>{req}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-heading text-[20px] font-semibold leading-[1.3] text-primary">
              How to apply
            </h2>
            <p className="max-w-prose text-[17px] leading-[1.6] text-foreground text-pretty">
              {sacrament.howToApply}
            </p>
          </section>
        </div>

        <aside className="flex flex-col items-start gap-4 rounded-md border border-border bg-surface p-6 text-left lg:col-span-4">
          <h2 className="font-heading text-[20px] font-semibold leading-[1.3] text-primary">
            Who to contact
          </h2>
          <p className="text-[15px] leading-[1.55] text-muted-foreground">
            {sacrament.contactNote}
          </p>
          <div className="flex flex-col gap-1 text-[15px]">
            <a
              href={`tel:${primaryPhone}`}
              className="w-fit font-semibold text-primary tabular-nums hover:underline underline-offset-4"
            >
              {formatPhoneDisplay(primaryPhone)}
            </a>
            <a
              href={`mailto:${settings.email}`}
              className="w-fit text-primary underline underline-offset-4 hover:text-primary-dark"
            >
              {settings.email}
            </a>
          </div>
          <div className="pt-1">
            <Button variant="default" asChild>
              <Link href={sacrament.ctaHref}>{sacrament.ctaLabel}</Link>
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
