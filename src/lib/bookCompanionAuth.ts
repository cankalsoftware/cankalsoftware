import crypto from "node:crypto";
import { cookies } from "next/headers";

export const COMPANION_COOKIE_NAME = "book_companion_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 days
const MAX_FAILED_ATTEMPTS = 10;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

const DEFAULT_FALLBACK_KEY = "SDLC-2026-READER";

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const failedAttemptStore = new Map<string, RateLimitEntry>();

/**
 * Reads allowed access keys from BOOK_COMPANION_KEY (supports comma-separated values)
 * with a fallback development key when the environment variable is unset.
 */
export function getValidCompanionKeys(): string[] {
  const raw = process.env.BOOK_COMPANION_KEY?.trim();
  if (!raw) {
    return [DEFAULT_FALLBACK_KEY];
  }
  const parsed = raw
    .split(",")
    .map((k) => k.trim().toUpperCase())
    .filter(Boolean);
  return parsed.length > 0 ? parsed : [DEFAULT_FALLBACK_KEY];
}

function getSigningSecret(): string {
  return (
    process.env.BOOK_COMPANION_SECRET?.trim() ||
    `${getValidCompanionKeys()[0]}::cankalsoftware-book-companion`
  );
}

function sha256(value: string): Buffer {
  return crypto.createHash("sha256").update(value, "utf8").digest();
}

/**
 * Timing-safe verification of a learner-entered book access key.
 */
export function verifyAccessKey(input: string): boolean {
  const normalized = input.trim().toUpperCase();
  if (!normalized) return false;

  const inputHash = sha256(normalized);
  return getValidCompanionKeys().some((validKey) => {
    const validHash = sha256(validKey);
    return crypto.timingSafeEqual(inputHash, validHash);
  });
}

/**
 * Generates an HMAC-SHA256 signed session token containing an expiry timestamp.
 */
export function createSessionToken(): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = Buffer.from(JSON.stringify({ exp }), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

/**
 * Verifies the HMAC-SHA256 signature and expiration of a session token.
 */
export function verifySessionToken(token?: string): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [payload, sig] = parts;
  if (!payload || !sig) return false;

  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { exp?: unknown };
    return (
      typeof decoded.exp === "number" &&
      decoded.exp > Math.floor(Date.now() / 1000)
    );
  } catch {
    return false;
  }
}

/**
 * Checks the current request's HttpOnly companion session cookie.
 */
export async function hasValidCompanionSession(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COMPANION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

/**
 * Checks whether an IP address has exceeded the brute-force attempt limit.
 */
export function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = failedAttemptStore.get(ip);
  if (!entry) {
    return { allowed: true, retryAfterSec: 0 };
  }
  if (now > entry.resetAt) {
    failedAttemptStore.delete(ip);
    return { allowed: true, retryAfterSec: 0 };
  }
  if (entry.count >= MAX_FAILED_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }
  return { allowed: true, retryAfterSec: 0 };
}

/**
 * Records a failed key verification attempt for the given IP address.
 */
export function recordFailedAttempt(ip: string): void {
  const now = Date.now();
  const entry = failedAttemptStore.get(ip);
  if (!entry || now > entry.resetAt) {
    failedAttemptStore.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return;
  }
  entry.count += 1;
}

/**
 * Standard no-index, no-cache security headers for companion API responses.
 */
export const NO_INDEX_API_HEADERS: Record<string, string> = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet",
};
