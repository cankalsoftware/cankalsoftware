import { NextResponse } from "next/server";
import { createSupabaseAuthServerClient } from "@/lib/supabaseServer";

export async function POST() {
  try {
    const supabase = await createSupabaseAuthServerClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
  } catch {
    // Always clear client view cleanly
  }

  return NextResponse.json(
    { ok: true },
    {
      headers: {
        "Cache-Control": "private, no-store, max-age=0",
        "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet",
      },
    }
  );
}
