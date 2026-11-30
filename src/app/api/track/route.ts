import { NextResponse, type NextRequest } from "next/server";
import { createPublicClient } from "@/lib/supabase/public";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!rateLimit(`track:${ip}`, 60, 60_000)) return new NextResponse(null, { status: 429 });
  let body: unknown;
  try {
    body = JSON.parse(await request.text());
  } catch {
    return new NextResponse(null, { status: 400 });
  }
  const { slug, kind } = (body ?? {}) as { slug?: unknown; kind?: unknown };
  if (typeof slug !== "string" || !/^[a-z0-9-]{3,40}$/.test(slug) || kind !== "quote") {
    return new NextResponse(null, { status: 400 });
  }
  await createPublicClient().rpc("track_page_event", { p_slug: slug, p_kind: "quote" });
  return new NextResponse(null, { status: 204 });
}
