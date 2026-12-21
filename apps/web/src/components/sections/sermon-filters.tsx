"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

interface SermonFiltersProps {
  years: string[];
  seriesList: string[];
  selectedYear: string;
  selectedSeries: string;
}

export function SermonFilters({
  years,
  seriesList,
  selectedYear,
  selectedSeries,
}: SermonFiltersProps) {
  const router = useRouter();

  function updateQuery(nextYear: string, nextSeries: string) {
    const params = new URLSearchParams();
    if (nextYear && nextYear !== "all") params.set("year", nextYear);
    if (nextSeries && nextSeries !== "all") params.set("series", nextSeries);
    const qs = params.toString();
    router.push(qs ? `/sermons?${qs}` : "/sermons");
  }

  return (
    <div className="flex flex-wrap items-end gap-4 sm:gap-6">
      <label className="flex w-[160px] flex-col gap-1.5 text-left">
        <span className="text-[13px] font-semibold leading-[1.3] text-muted-foreground">
          Year
        </span>
        <select
          name="year"
          value={selectedYear}
          onChange={(e) => updateQuery(e.target.value, selectedSeries)}
          className="min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-[15px] text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="all">All years</option>
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </label>

      <label className="flex w-[220px] flex-col gap-1.5 text-left">
        <span className="text-[13px] font-semibold leading-[1.3] text-muted-foreground">
          Series
        </span>
        <select
          name="series"
          value={selectedSeries}
          onChange={(e) => updateQuery(selectedYear, e.target.value)}
          disabled={seriesList.length === 0}
          className="min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-[15px] text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60"
        >
          <option value="all">All series</option>
          {seriesList.map((series) => (
            <option key={series} value={series}>
              {series}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
