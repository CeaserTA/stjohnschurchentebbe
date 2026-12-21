const CHURCH_TIMEZONE = "Africa/Kampala";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: CHURCH_TIMEZONE,
});

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: CHURCH_TIMEZONE,
});

function parseDateInput(value: Date | string): Date {
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) {
      throw new Error("Invalid Date instance");
    }
    return value;
  }

  // Treat YYYY-MM-DD date-only strings as midday Kampala time to avoid midnight UTC drift.
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return new Date(`${value}T12:00:00+03:00`);
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    throw new Error(`Invalid date value: "${value}"`);
  }
  return parsed;
}

/**
 * Formats a date in Africa/Kampala per AGENTS.md §3: `d M Y` (e.g. `19 Jul 2026`).
 */
export function formatDate(value: Date | string): string {
  const date = parseDateInput(value);
  return dateFormatter.format(date).replace(/\bSept\b/, "Sep");
}

/**
 * Formats a time in Africa/Kampala per AGENTS.md §3: 12-hour clock (e.g. `7:00 AM`).
 */
export function formatTime(value: Date | string): string {
  const date = parseDateInput(value);
  return timeFormatter.format(date);
}
