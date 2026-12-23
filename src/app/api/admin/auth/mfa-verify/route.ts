import { NextRequest, NextResponse } from "next/server";
import {
  createSupabaseAuthServerClient,
  isAdminEmailAllowed,
} from "@/lib/supabaseServer";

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
    const body = (await req.json()) as { factorId?: string; code?: string };
    const factorId = (body.factorId || "").trim();
    const code = (body.code || "").replace(/\s+/g, "");

    if (!factorId || !/^\d{6}$/.test(code)) {
      return noStoreJson(
        { error: "Please enter a valid 6-digit authenticator code." },
        400
      );
    }

    const supabase = await createSupabaseAuthServerClient();
    if (!supabase) {
      return noStoreJson({ error: "Authentication service unavailable." }, 503);
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user?.email || !isAdminEmailAllowed(user.email)) {
      return noStoreJson({ error: "Unauthorised." }, 401);
    }

    const { error } = await supabase.auth.mfa.challengeAndVerify({
      factorId,
      code,
    });

    if (error) {
      return noStoreJson({ error: "Invalid verification code." }, 401);
    }

    return noStoreJson({ ok: true, email: user.email });
  } catch {
    return noStoreJson({ error: "MFA verification failed." }, 500);
  }
}
