import { NextResponse, type NextRequest } from "next/server";
import { createPublicClient } from "@/lib/supabase/public";

/** The "Made with DAYMAKER" badge: count the click, then send the visitor to the home page. */
export async function GET(request: NextRequest) {
  const from = request.nextUrl.searchParams.get("from") ?? "";
  const target = new URL("/", request.url);
  if (/^[a-z0-9-]{3,40}$/.test(from)) {
    await createPublicClient().rpc("track_page_event", { p_slug: from, p_kind: "badge" });
    target.searchParams.set("ref", from);
  }
  return NextResponse.redirect(target, { status: 302 });
}
