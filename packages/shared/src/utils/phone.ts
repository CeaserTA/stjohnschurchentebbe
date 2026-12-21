/**
 * Normalizes Ugandan (and international E.164) phone numbers per AGENTS.md §3.
 * Accepts "0755094626", "+256 755 094626", "256755094626" -> "+256755094626".
 */
export function normalizePhone(input: string): string {
  const cleaned = input.trim().replace(/[\s\-()]/g, "");
  if (!cleaned) {
    throw new Error("Phone number is required");
  }

  if (cleaned.startsWith("+")) {
    const digits = cleaned.slice(1);
    if (!/^\d{9,15}$/.test(digits)) {
      throw new Error(`Invalid international phone number: "${input}"`);
    }
    return `+${digits}`;
  }

  if (/^0\d{9}$/.test(cleaned)) {
    return `+256${cleaned.slice(1)}`;
  }

  if (/^256\d{9}$/.test(cleaned)) {
    return `+${cleaned}`;
  }

  throw new Error(`Invalid Ugandan phone number: "${input}"`);
}

export function isValidPhone(input: string): boolean {
  try {
    normalizePhone(input);
    return true;
  } catch {
    return false;
  }
}

/** Formats E.164 Ugandan phone for display: "+256755094626" -> "+256 755 094626". */
export function formatPhoneDisplay(e164: string): string {
  const normalized = normalizePhone(e164);
  if (normalized.startsWith("+256") && normalized.length === 13) {
    return `+256 ${normalized.slice(4, 7)} ${normalized.slice(7)}`;
  }
  return normalized;
}
