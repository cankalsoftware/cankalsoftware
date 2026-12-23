import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export function getSupabaseUrl(): string {
  return (
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    ""
  ).trim();
}

export function getSupabaseAnonKey(): string {
  return (
    process.env.SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    ""
  ).trim();
}

export function getSupabaseServiceKey(): string {
  return (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    ""
  ).trim();
}

export function getAllowedAdminEmails(): string[] {
  const raw = process.env.ADMIN_ALLOWED_EMAILS || "";
  return raw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

/**
 * Fail-closed allowlist check: if ADMIN_ALLOWED_EMAILS is unset or empty,
 * no account is permitted to access admin routes.
 */
export function isAdminEmailAllowed(email?: string | null): boolean {
  if (!email) return false;
  const allowlist = getAllowedAdminEmails();
  if (allowlist.length === 0) return false;
  return allowlist.includes(email.trim().toLowerCase());
}

/**
 * Server-only Supabase client using service role key.
 * NEVER import into Client Components or expose to the browser.
 * Returns null if Supabase credentials are not configured.
 */
export function createSupabaseAdminClient(): SupabaseClient | null {
  const url = getSupabaseUrl();
  const serviceKey = getSupabaseServiceKey();
  if (!url || !serviceKey) return null;

  return createClient(url, serviceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

/**
 * Server-only Supabase Auth client bound to Next.js cookies via @supabase/ssr.
 */
export async function createSupabaseAuthServerClient(): Promise<SupabaseClient | null> {
  const url = getSupabaseUrl();
  const anonKey = getSupabaseAnonKey();
  if (!url || !anonKey) return null;

  const cookieStore = await cookies();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, {
              ...options,
              httpOnly: true,
              secure: process.env.NODE_ENV === "production",
              sameSite: "lax",
              path: "/",
            });
          });
        } catch {
          // Called from a Server Component where mutating cookies is disallowed;
          // session refresh is handled by src/proxy.ts.
        }
      },
    },
  });
}

export type AdminAuthResult =
  | {
      authenticated: true;
      needsMfa: false;
      userId: string;
      email: string;
    }
  | {
      authenticated: false;
      needsMfa: boolean;
      email?: string;
      reason: "not_configured" | "unauthenticated" | "forbidden" | "mfa_required";
    };

/**
 * Verifies Supabase session via getUser() (server-validated, never getSession() alone),
 * enforces ADMIN_ALLOWED_EMAILS allowlist, and checks TOTP MFA assurance level when enrolled.
 */
export async function getAuthenticatedAdmin(): Promise<AdminAuthResult> {
  const supabase = await createSupabaseAuthServerClient();
  if (!supabase) {
    return { authenticated: false, needsMfa: false, reason: "not_configured" };
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user?.email) {
    return { authenticated: false, needsMfa: false, reason: "unauthenticated" };
  }

  if (!isAdminEmailAllowed(user.email)) {
    return {
      authenticated: false,
      needsMfa: false,
      email: user.email,
      reason: "forbidden",
    };
  }

  const { data: aalData } =
    await supabase.auth.mfa.getAuthenticatorAssuranceLevel();

  if (
    aalData?.nextLevel === "aal2" &&
    aalData?.currentLevel !== "aal2"
  ) {
    return {
      authenticated: false,
      needsMfa: true,
      email: user.email,
      reason: "mfa_required",
    };
  }

  return {
    authenticated: true,
    needsMfa: false,
    userId: user.id,
    email: user.email,
  };
}
