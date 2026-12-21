"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import {
  Button,
  Separator,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  cn,
} from "@stjohns/ui";
import { PRIMARY_NAV_GROUPS } from "./navigation";

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Open menu"
          className="lg:hidden"
        >
          <Menu aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="p-0">
        <SheetHeader className="pr-14">
          <SheetTitle>St. John&apos;s Parish Church</SheetTitle>
          <SheetDescription className="sr-only">
            Main parish navigation menu
          </SheetDescription>
        </SheetHeader>

        <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-5 py-4">
          <div className="flex flex-col gap-5">
            {PRIMARY_NAV_GROUPS.map((group) => (
              <div key={group.label} className="flex flex-col gap-1">
                <p className="font-heading text-[15px] font-semibold text-primary">
                  {group.label}
                </p>
                <ul className="flex flex-col divide-y divide-border border-y border-border">
                  {group.items.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <li key={item.href}>
                        <SheetClose asChild>
                          <Link
                            href={item.href}
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                              "flex min-h-11 items-center py-2 text-[16px] transition-colors duration-150 ease-out hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                              isActive ? "font-semibold text-primary" : "text-foreground",
                            )}
                          >
                            {item.label}
                          </Link>
                        </SheetClose>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </nav>

        <SheetFooter>
          <Separator className="sr-only" />
          <SheetClose asChild>
            <Button variant="secondary" asChild className="w-full">
              <Link href="/join">Register</Link>
            </Button>
          </SheetClose>
          <SheetClose asChild>
            <Button variant="accent" asChild className="w-full">
              <Link href="/giving">Give</Link>
            </Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
