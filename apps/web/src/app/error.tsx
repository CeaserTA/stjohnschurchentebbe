"use client";

import Link from "next/link";
import { Button } from "@stjohns/ui";

interface ErrorPageProps {
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 py-12 md:px-8 md:py-16">
      <section className="flex max-w-[560px] flex-col gap-5 text-left">
        <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary md:text-[36px]">
          Something went wrong.
        </h1>
        <p className="text-[17px] leading-[1.6] text-muted-foreground">
          We had trouble loading this page. Please try again, or return to the homepage.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" onClick={reset}>
            Try again
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/">Return home</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
