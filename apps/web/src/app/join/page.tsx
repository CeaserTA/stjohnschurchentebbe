import type { Metadata } from "next";
import { getCellGroups, getMinistryBySlug } from "@/lib/content";
import { MemberRegistrationForm } from "@/components/join/member-registration-form";

export const metadata: Metadata = {
  title: "Register as a member",
  description:
    "Register as a member of St. John's Parish Church, Entebbe. No login account is required.",
  alternates: {
    canonical: "/join",
  },
};

interface JoinPageProps {
  searchParams: Promise<{ ministry?: string; source?: string }>;
}

export default async function JoinPage({ searchParams }: JoinPageProps) {
  const { ministry, source } = await searchParams;
  const [cellGroups, matchedMinistry] = await Promise.all([
    getCellGroups(),
    ministry ? getMinistryBySlug(ministry) : Promise.resolve(null),
  ]);

  const initialSource: "WEB" | "QR" = source?.toLowerCase() === "qr" ? "QR" : "WEB";

  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 py-6 md:px-8 md:py-12">
      <MemberRegistrationForm
        cellGroups={cellGroups}
        initialMinistryName={matchedMinistry?.name ?? null}
        initialSource={initialSource}
      />
    </div>
  );
}
