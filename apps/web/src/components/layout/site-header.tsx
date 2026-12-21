"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Button,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  cn,
} from "@stjohns/ui";
import { PRIMARY_NAV_GROUPS } from "./navigation";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background">
      <div className="mx-auto flex w-full max-w-[1120px] items-center justify-between gap-3 px-4 py-3 md:px-8 md:py-4">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
        >
          <Image
            src="/images/brand/logo-light-bg.png"
            alt="St. John's Parish Church, Entebbe crest"
            width={40}
            height={32}
            priority
            className="h-8 w-auto shrink-0 object-contain"
          />
          <span
            translate="no"
            className="font-heading text-[17px] font-semibold leading-tight text-primary md:text-[18px]"
          >
            <span className="sm:hidden">St. John&apos;s Parish Church</span>
            <span className="hidden sm:inline">St. John&apos;s Parish Church, Entebbe</span>
          </span>
        </Link>

        {/* Desktop navigation (docs/03 §5.0) */}
        <div className="hidden items-center gap-4 lg:flex">
          <NavigationMenu aria-label="Main navigation">
            <NavigationMenuList>
              {PRIMARY_NAV_GROUPS.map((group) => {
                const isGroupActive = group.items.some((item) => pathname === item.href);
                return (
                  <NavigationMenuItem key={group.label}>
                    <NavigationMenuTrigger
                      className={cn(
                        isGroupActive &&
                          "font-semibold text-primary underline underline-offset-4",
                      )}
                    >
                      {group.label}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="flex flex-col gap-1">
                        {group.items.map((item) => {
                          const isItemActive = pathname === item.href;
                          return (
                            <li key={item.href}>
                              <NavigationMenuLink asChild>
                                <Link
                                  href={item.href}
                                  aria-current={isItemActive ? "page" : undefined}
                                  className={cn(
                                    "flex flex-col gap-0.5 rounded-sm px-3 py-2 text-left transition-colors duration-150 ease-out hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                    isItemActive && "bg-surface",
                                  )}
                                >
                                  <span
                                    className={cn(
                                      "text-[15px] leading-[1.3]",
                                      isItemActive
                                        ? "font-semibold text-primary"
                                        : "font-semibold text-foreground",
                                    )}
                                  >
                                    {item.label}
                                  </span>
                                  {item.description ? (
                                    <span className="text-[13px] leading-[1.4] text-muted-foreground">
                                      {item.description}
                                    </span>
                                  ) : null}
                                </Link>
                              </NavigationMenuLink>
                            </li>
                          );
                        })}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="flex items-center gap-2 border-l border-border pl-4">
            <Button variant="secondary" asChild>
              <Link href="/join">Register</Link>
            </Button>
            <Button variant="accent" asChild>
              <Link href="/giving">Give</Link>
            </Button>
          </div>
        </div>

        {/* Mobile actions matching home_mobile.html + shadcn Sheet (docs/16 #6) */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <Button variant="accent" size="sm" asChild>
            <Link href="/giving">Give</Link>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
