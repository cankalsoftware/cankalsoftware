import { NextRequest, NextResponse } from "next/server";
import {
  NO_INDEX_API_HEADERS,
  hasValidCompanionSession,
} from "@/lib/bookCompanionAuth";
import { resolveCompanionDownload } from "@/lib/bookCompanionData";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const unlocked = await hasValidCompanionSession();
  if (!unlocked) {
    return NextResponse.json(
      { error: "Reader access key required." },
      { status: 401, headers: NO_INDEX_API_HEADERS }
    );
  }

  const { slug } = await context.params;
  const target = resolveCompanionDownload(slug);
  if (!target) {
    return NextResponse.json(
      { error: "Download link has not been configured yet." },
      { status: 404, headers: NO_INDEX_API_HEADERS }
    );
  }

  return NextResponse.redirect(target.url, {
    status: 302,
    headers: NO_INDEX_API_HEADERS,
  });
}
