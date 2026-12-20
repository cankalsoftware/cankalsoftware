import { NextRequest, NextResponse } from "next/server";
import {
  COMPANION_COOKIE_NAME,
  NO_INDEX_API_HEADERS,
  checkRateLimit,
  createSessionToken,
  recordFailedAttempt,
  verifyAccessKey,
} from "@/lib/bookCompanionAuth";
import { getPublicCompanionPayload } from "@/lib/bookCompanionData";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        unlocked: false,
        error: `Too many invalid key attempts. Please wait ${limit.retryAfterSec} seconds and try again.`,
      },
      { status: 429, headers: NO_INDEX_API_HEADERS }
    );
  }

  let key = "";
  try {
    const body = (await req.json()) as { key?: unknown };
    if (typeof body?.key === "string") {
      key = body.key;
    }
  } catch {
    return NextResponse.json(
      { unlocked: false, error: "Invalid request payload." },
      { status: 400, headers: NO_INDEX_API_HEADERS }
    );
  }

  if (!verifyAccessKey(key)) {
    recordFailedAttempt(ip);
    return NextResponse.json(
      {
        unlocked: false,
        error:
          "Invalid book companion key. Please check the access key printed in your copy of The AI-Augmented SDLC.",
      },
      { status: 401, headers: NO_INDEX_API_HEADERS }
    );
  }

  const token = createSessionToken();
  const response = NextResponse.json(
    { unlocked: true, data: getPublicCompanionPayload() },
    { status: 200, headers: NO_INDEX_API_HEADERS }
  );

  response.cookies.set(COMPANION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return response;
}

export async function DELETE() {
  const response = NextResponse.json(
    { unlocked: false },
    { status: 200, headers: NO_INDEX_API_HEADERS }
  );

  response.cookies.set(COMPANION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return response;
}
