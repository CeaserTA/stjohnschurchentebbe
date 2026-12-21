import Link from "next/link";
import { ChevronRight } from "lucide-react";

const HELPFUL_LINKS = [
  { label: "Home", href: "/" },
  { label: "Weekly programme", href: "/program" },
  { label: "Contact us", href: "/contact-us" },
];

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 py-12 md:px-8 md:py-16">
      <section className="flex max-w-[560px] flex-col gap-6 text-left">
        <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary md:text-[36px]">
          We couldn&apos;t find that page.
        </h1>

        <ul className="divide-y divide-border border-y border-border">
          {HELPFUL_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex min-h-12 items-center justify-between px-1 py-3 text-[17px] font-semibold text-primary transition-colors duration-150 ease-out hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
              >
                <span>{item.label}</span>
                <ChevronRight className="size-5 text-muted-foreground" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
