import type { Metadata } from "next";
import Link from "next/link";
import { getServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Classes and requests",
  description:
    "How to enquire about Confirmation classes, Baptism, Holy Matrimony, and the parish magazine at St. John's Parish Church, Entebbe.",
  alternates: {
    canonical: "/services",
  },
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-8 px-4 py-6 md:px-8 md:py-12 lg:gap-12">
      <section className="flex flex-col gap-2 text-left">
        <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary lg:text-[36px]">
          Classes and requests
        </h1>
        <p className="max-w-prose text-[15px] leading-[1.6] text-muted-foreground">
          Enquiries and enrolments are handled through the Parish Office. Online registration will
          be added in a later release.
        </p>
      </section>

      <ul className="divide-y divide-border border-y border-border">
        {services.map((service) => (
          <li
            key={service.slug}
            className="grid grid-cols-1 items-baseline gap-3 py-6 text-left lg:grid-cols-12 lg:gap-6"
          >
            <div className="flex flex-col gap-1 lg:col-span-4">
              <h2 className="font-heading text-[20px] font-semibold leading-[1.3] text-primary">
                {service.title}
              </h2>
              {service.schedule ? (
                <p className="text-[14px] font-semibold text-muted-foreground tabular-nums">
                  {service.schedule}
                </p>
              ) : null}
              {service.fee ? (
                <p className="text-[14px] font-semibold text-muted-foreground tabular-nums">
                  {service.fee}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-1.5 lg:col-span-5">
              <p className="text-[15px] leading-[1.6] text-foreground lg:text-[17px]">
                {service.summary}
              </p>
              <p className="text-[15px] leading-[1.55] text-muted-foreground">
                {service.howToApply}
              </p>
            </div>

            <div className="lg:col-span-3 lg:text-right">
              <Link
                href={service.contactHref}
                className="inline-flex min-h-11 items-center text-[15px] font-semibold text-primary underline underline-offset-4 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
              >
                {service.contactLabel}
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
