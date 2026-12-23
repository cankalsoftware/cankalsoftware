import { NextRequest, NextResponse } from "next/server";
import {
  createSupabaseAuthServerClient,
  isAdminEmailAllowed,
} from "@/lib/supabaseServer";

// Simple in-memory brute-force throttle: max 5 failed attempts per 15 minutes
const failedAttempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

function getThrottleKey(req: NextRequest, email: string): string {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    "unknown";
  return `${ip}:${email.toLowerCase()}`;
}

function isThrottled(key: string): boolean {
  const now = Date.now();
  const entry = failedAttempts.get(key);
  if (!entry || now > entry.resetAt) return false;
  return entry.count >= MAX_ATTEMPTS;
}

function recordFailure(key: string): void {
  const now = Date.now();
  if (failedAttempts.size > 1000) {
    for (const [k, v] of failedAttempts.entries()) {
      if (now > v.resetAt) failedAttempts.delete(k);
    }
  }
  const entry = failedAttempts.get(key);
  if (!entry || now > entry.resetAt) {
    failedAttempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function noStoreJson(data: Record<string, unknown>, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: {
      "Cache-Control": "private, no-store, max-age=0",
      "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet",
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { email?: string; password?: string };
    const email = (body.email || "").trim().toLowerCase();
    const password = body.password || "";

    if (!email || !password) {
      return noStoreJson({ error: "Email and password are required." }, 400);
    }

    const throttleKey = getThrottleKey(req, email);
    if (isThrottled(throttleKey)) {
      return noStoreJson(
        { error: "Too many failed login attempts. Please wait 15 minutes and try again." },
        429
      );
    }

    const supabase = await createSupabaseAuthServerClient();
    if (!supabase) {
      return noStoreJson(
        { error: "Admin authentication is not yet configured on the server." },
        503
      );
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user?.email) {
      recordFailure(throttleKey);
      return noStoreJson({ error: "Invalid credentials." }, 401);
    }

    if (!isAdminEmailAllowed(data.user.email)) {
      await supabase.auth.signOut();
      recordFailure(throttleKey);
      return noStoreJson(
        { error: "This account is not authorised for admin access." },
        403
      );
    }

    failedAttempts.delete(throttleKey);

    // Check whether TOTP MFA verification is required
    const { data: aalData } =
      await supabase.auth.mfa.getAuthenticatorAssuranceLevel();

    if (aalData?.nextLevel === "aal2" && aalData?.currentLevel !== "aal2") {
      const { data: factorsData } = await supabase.auth.mfa.listFactors();
      const verifiedTotp = factorsData?.totp?.find(
        (factor) => factor.status === "verified"
      );

      if (verifiedTotp) {
        return noStoreJson({
          ok: true,
          requiresMfa: true,
          factorId: verifiedTotp.id,
        });
      }
    }

    return noStoreJson({
      ok: true,
      requiresMfa: false,
      email: data.user.email,
    });
  } catch {
    return noStoreJson({ error: "Unable to process sign-in request." }, 500);
  }
}
