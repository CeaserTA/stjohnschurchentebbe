import type { Metadata } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { Toaster } from "@stjohns/ui";
import { getSettings } from "@/lib/content";
import { SkipLink } from "@/components/layout/skip-link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import "../styles/globals.css";

const sourceSerif4 = Source_Serif_4({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-source-serif-4",
  display: "swap",
});

const sourceSans3 = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-source-sans-3",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "St. John's Parish Church, Entebbe",
    template: "%s · St. John's Parish Church, Entebbe",
  },
  description:
    "A warm and welcoming parish family in Entebbe, growing together in faith, worship, and service to Christ.",
  metadataBase: new URL(process.env.WEB_URL || "https://stjohnschurchentebbe.com"),
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();

  return (
    <html lang="en" className={`${sourceSerif4.variable} ${sourceSans3.variable}`}>
      <body className="flex min-h-screen flex-col bg-background font-body text-foreground antialiased">
        <SkipLink />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter settings={settings} />
        <Toaster />
      </body>
    </html>
  );
}
