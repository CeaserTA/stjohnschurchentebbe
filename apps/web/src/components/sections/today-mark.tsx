"use client";

import * as React from "react";

interface TodayMarkProps {
  /** Matches weekday name(s), e.g. "Sunday" or "Monday – Friday" */
  dayLabel: string;
}

const WEEKDAYS = new Set(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]);

function emptySubscribe(): () => void {
  return () => {};
}

function getClientKampalaWeekday(): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "Africa/Kampala",
  }).format(new Date());
}

function getServerSnapshot(): null {
  return null;
}

function matchesKampalaWeekday(dayLabel: string, currentWeekday: string | null): boolean {
  if (!currentWeekday) return false;
  if (dayLabel === currentWeekday) return true;
  if (dayLabel === "Monday – Friday" && WEEKDAYS.has(currentWeekday)) return true;
  return false;
}

export function TodayMark({ dayLabel }: TodayMarkProps) {
  const currentWeekday = React.useSyncExternalStore(
    emptySubscribe,
    getClientKampalaWeekday,
    getServerSnapshot,
  );

  if (!matchesKampalaWeekday(dayLabel, currentWeekday)) {
    return null;
  }

  return (
    <span className="text-[13px] font-semibold leading-[1.3] text-accent">
      Today
    </span>
  );
}
