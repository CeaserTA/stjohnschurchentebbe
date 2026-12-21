import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getSacraments } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sacraments",
  description:
    "Holy Matrimony, Holy Baptism, Confirmation, and Holy Communion at St. John's Parish Church, Entebbe.",
  alternates: {
    canonical: "/sacraments",
  },
};

export default async function SacramentsPage() {
  const sacraments = await getSacraments();

  return (
    <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-8 px-4 py-6 md:px-8 md:py-12 lg:gap-12">
      <section className="flex flex-col gap-2 text-left">
        <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary lg:text-[36px]">
          Sacraments
        </h1>
        <p className="max-w-prose text-[15px] leading-[1.6] text-muted-foreground lg:text-[17px]">
          Learn what each sacrament means in our Anglican parish, what is required, and how to apply
          through the Parish Office.
        </p>
      </section>

      <ul className="divide-y divide-border border-y border-border">
        {sacraments.map((sacrament, index) => (
          <li key={sacrament.slug}>
            <Link
              href={`/sacraments/${sacrament.slug}`}
              className="grid grid-cols-1 items-center gap-5 px-1 py-6 text-left transition-colors duration-150 ease-out hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset lg:grid-cols-12 lg:gap-8 lg:px-3 lg:py-8"
            >
              <div className="overflow-hidden rounded-md border border-border bg-surface lg:col-span-4">
                <Image
                  src={sacrament.image}
                  alt={sacrament.imageAlt}
                  width={800}
                  height={533}
                  priority={index < 2}
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="h-[190px] w-full object-cover object-[50%_20%]"
                />
              </div>
              <div className="flex flex-col gap-2 lg:col-span-8">
                <h2 className="font-heading text-[22px] font-semibold leading-[1.25] text-primary lg:text-[24px]">
                  {sacrament.name}
                </h2>
                <p className="max-w-prose text-[15px] leading-[1.6] text-foreground lg:text-[17px]">
                  {sacrament.summary}
                </p>
                <span className="pt-1 text-[15px] font-semibold text-primary underline underline-offset-4">
                  Requirements and how to apply
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
