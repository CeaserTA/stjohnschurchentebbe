import fs from "node:fs";
import path from "node:path";

export type ContentSource = "json" | "api";

export function getContentSource(): ContentSource {
  const raw = process.env.CONTENT_SOURCE?.trim().toLowerCase();
  if (raw === "api") {
    return "api";
  }
  return "json";
}

export function getApiInternalUrl(): string {
  return process.env.API_INTERNAL_URL || process.env.API_URL || "http://localhost:4000";
}

/**
 * Resolves the monorepo root `content/` directory whether executed from repo root
 * or from `apps/web`.
 */
export function resolveContentDir(): string {
  const candidates = [
    path.resolve(process.cwd(), "content"),
    path.resolve(process.cwd(), "..", "..", "content"),
  ];

  for (const candidate of candidates) {
    if (
      fs.existsSync(/* turbopackIgnore: true */ candidate) &&
      fs.statSync(/* turbopackIgnore: true */ candidate).isDirectory()
    ) {
      return candidate;
    }
  }

  throw new Error(
    `Could not locate content/ directory. Searched: ${candidates.join(", ")}`,
  );
}
