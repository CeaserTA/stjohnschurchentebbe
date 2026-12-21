import { NextResponse, type NextRequest } from "next/server";

interface RouteContext {
  params: Promise<{ slug: string }>;
}

/**
 * Stable short URL for printed event QR codes (docs/04 QR-5, docs/08 §1).
 * Returns an HTTP 307 redirect to the canonical /events/[slug] page.
 */
export async function GET(request: NextRequest, context: RouteContext) {
  const { slug } = await context.params;
  const target = new URL(`/events/${encodeURIComponent(slug)}`, request.url);
  return NextResponse.redirect(target, 307);
}
