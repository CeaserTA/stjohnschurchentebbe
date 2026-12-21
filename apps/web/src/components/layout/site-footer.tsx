import Link from "next/link";
import { formatPhoneDisplay, type SiteSettings } from "@stjohns/shared";
import { FooterNewsletterForm } from "../forms/footer-newsletter-form";

interface SiteFooterProps {
  settings: SiteSettings;
}

export function SiteFooter({ settings }: SiteFooterProps) {
  const primaryPhone = settings.phones[0] ?? "+256755094626";

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-8 px-4 py-10 md:px-8 lg:grid-cols-12 lg:py-12">
        {/* Column 1: Church identity & contacts */}
        <div className="flex flex-col gap-1.5 text-left lg:col-span-4">
          <p
            translate="no"
            className="font-heading text-[18px] font-semibold leading-[1.35] text-primary"
          >
            {settings.churchName}
          </p>
          <p className="text-[15px] leading-[1.5] text-foreground">{settings.shortAddress}</p>
          <a
            href={`mailto:${settings.email}`}
            className="w-fit text-[15px] leading-[1.5] text-primary underline underline-offset-4 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          >
            {settings.email}
          </a>
          <a
            href={`tel:${primaryPhone}`}
            className="w-fit text-[15px] leading-[1.5] text-primary tabular-nums hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          >
            {formatPhoneDisplay(primaryPhone)}
          </a>
          {/* TODO(TBC: Q-18): Only YouTube shown until real social profile URLs are supplied */}
          {settings.socials.youtube ? (
            <a
              href={settings.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 w-fit text-[15px] leading-[1.5] text-primary underline underline-offset-4 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            >
              YouTube channel
            </a>
          ) : null}
        </div>

        {/* Column 2: Office hours & legal */}
        <div className="flex flex-col gap-1.5 text-left lg:col-span-4">
          <p className="text-[15px] font-semibold leading-[1.3] text-foreground">Office hours</p>
          <p className="text-[15px] leading-[1.5] text-muted-foreground">{settings.officeHours}</p>
          <p className="text-[15px] leading-[1.5] text-muted-foreground">{settings.sundayHours}</p>
          <div className="mt-4 flex items-center gap-6 border-t border-border pt-4 lg:border-t-0 lg:pt-2">
            <Link
              href="/privacy"
              className="text-[15px] leading-[1.5] text-muted-foreground transition-colors duration-150 ease-out hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-[15px] leading-[1.5] text-muted-foreground transition-colors duration-150 ease-out hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            >
              Terms
            </Link>
          </div>
        </div>

        {/* Column 3: Newsletter */}
        <div className="lg:col-span-4">
          <FooterNewsletterForm />
        </div>
      </div>
    </footer>
  );
}
