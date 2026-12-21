import type { Metadata } from "next";
import Image from "next/image";
import { Separator } from "@stjohns/ui";
import { getTeam } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our team",
  description:
    "Clergy and parish leadership serving St. John's Parish Church, Entebbe.",
  alternates: {
    canonical: "/team",
  },
};

export default async function TeamPage() {
  const team = await getTeam();
  const photographedLeaders = team.filter((member) => Boolean(member.image));
  const directoryLeaders = team.filter((member) => !member.image);

  return (
    <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-10 px-4 py-6 md:px-8 md:py-12 lg:gap-12">
      <section className="flex flex-col gap-2 text-left">
        <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary lg:text-[36px]">
          Our team
        </h1>
      </section>

      {/* Senior clergy & laity leadership with real portraits */}
      <ul className="grid grid-cols-2 items-start gap-4 sm:gap-6 md:grid-cols-3 lg:gap-8">
        {photographedLeaders.map((member, index) => (
          <li key={`${member.name}-${member.role}`} className="flex flex-col gap-3 text-left">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md border border-border bg-surface">
              {member.image ? (
                <Image
                  src={member.image}
                  alt={`${member.name}, ${member.role}`}
                  fill
                  priority={index < 3}
                  sizes="(max-width: 768px) 46vw, 340px"
                  className="object-cover object-top"
                />
              ) : null}
            </div>
            <div className="flex flex-col gap-0.5">
              <h2 className="font-heading text-[17px] font-semibold leading-[1.3] text-primary sm:text-[20px]">
                {member.name}
              </h2>
              <p className="text-[14px] leading-[1.5] text-muted-foreground sm:text-[15px]">
                {member.role}
              </p>
            </div>
          </li>
        ))}
      </ul>

      {directoryLeaders.length > 0 ? (
        <>
          <Separator />

          <section aria-labelledby="council-leaders-heading" className="flex flex-col gap-5 text-left">
            <h2
              id="council-leaders-heading"
              className="font-heading text-[24px] font-semibold leading-[1.25] text-primary"
            >
              Parish Council and ministry leaders
            </h2>

            <ul className="grid grid-cols-1 border-y border-border sm:grid-cols-2 sm:gap-x-10">
              {directoryLeaders.map((member) => (
                <li
                  key={`${member.name}-${member.role}`}
                  className="flex flex-col gap-0.5 border-b border-border py-4 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0"
                >
                  <span className="font-heading text-[17px] font-semibold leading-[1.35] text-primary">
                    {member.name}
                  </span>
                  <span className="text-[15px] leading-[1.5] text-muted-foreground">
                    {member.role}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </>
      ) : null}
    </div>
  );
}
