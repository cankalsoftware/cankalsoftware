import { NextResponse } from "next/server";
import {
  NO_INDEX_API_HEADERS,
  hasValidCompanionSession,
} from "@/lib/bookCompanionAuth";
import { getPublicCompanionPayload } from "@/lib/bookCompanionData";

export async function GET() {
  const unlocked = await hasValidCompanionSession();
  if (!unlocked) {
    return NextResponse.json(
      { unlocked: false },
      { status: 401, headers: NO_INDEX_API_HEADERS }
    );
  }

  return NextResponse.json(
    { unlocked: true, data: getPublicCompanionPayload() },
    { status: 200, headers: NO_INDEX_API_HEADERS }
  );
}
