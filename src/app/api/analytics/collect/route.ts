import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabaseServer";

const ALLOWED_EVENTS = new Set([
  "page_view",
  "tool_scan_started",
  "tool_scan_completed",
  "button_click",
  "tab_switch",
  "cta_click",
  "book_action",
  "form_submitted",
]);

const ALLOWED_DEVICES = new Set(["desktop", "tablet", "mobile"]);

const ALLOWED_ORIGIN_HOSTS = new Set([
  "cankalsoftware.com",
  "www.cankalsoftware.com",
  "cankalsoftware.co.uk",
  "www.cankalsoftware.co.uk",
  "localhost",
  "127.0.0.1",
]);

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const BOT_UA_REGEX =
  /bot|crawler|spider|slurp|headless|lighthouse|pingdom|uptime|curl|wget|python-requests|go-http-client|axios/i;

const MAX_BODY_BYTES = 2048;

// Lightweight in-memory burst rate limiter:
// - consented mode: max 60 events / min per flow_id
// - aggregate mode: max 300 events / min per (tool_name, event_name, element_id) — zero IP tracking
const flowBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(bucketKey: string, limit = 60): boolean {
  const now = Date.now();
  // Periodic pruning so memory stays bounded
  if (flowBuckets.size > 5000) {
    for (const [key, bucket] of flowBuckets.entries()) {
      if (now > bucket.resetAt) flowBuckets.delete(key);
    }
  }

  const current = flowBuckets.get(bucketKey);
  if (!current || now > current.resetAt) {
    flowBuckets.set(bucketKey, { count: 1, resetAt: now + 60_000 });
    return false;
  }

  current.count += 1;
  return current.count > limit;
}

function isOriginAllowed(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // sendBeacon or same-origin requests may omit Origin
  try {
    const host = new URL(origin).hostname.toLowerCase();
    return ALLOWED_ORIGIN_HOSTS.has(host);
  } catch {
    return false;
  }
}

function sanitizeText(value: unknown, maxLen: number): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value.trim().slice(0, maxLen);
  return cleaned.length > 0 ? cleaned : null;
}

function sanitizePath(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const withoutQuery = value.split("?")[0]?.split("#")[0]?.trim() || "";
  if (!withoutQuery.startsWith("/")) return null;
  const normalized = withoutQuery.length > 1 ? withoutQuery.replace(/\/+$/, "") : "/";
  if (normalized.length > 160) return null;
  // Never ingest private admin or book companion routes
  if (
    normalized === "/admin" ||
    normalized.startsWith("/admin/") ||
    normalized === "/book/companion" ||
    normalized.startsWith("/book/companion/")
  ) {
    return null;
  }
  return normalized;
}

function sanitizeReferrerDomain(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().toLowerCase();
  if (!trimmed) return null;
  if (trimmed === "direct") return "direct";
  try {
    const host = trimmed.includes("://")
      ? new URL(trimmed).hostname.toLowerCase()
      : trimmed.split("/")[0]?.split(":")[0] || "";
    return host ? host.slice(0, 100) : null;
  } catch {
    return null;
  }
}

function emptyResponse(status = 204) {
  return new NextResponse(null, {
    status,
    headers: {
      "Cache-Control": "private, no-store, max-age=0",
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    if (process.env.ANALYTICS_ENABLED === "false") {
      return emptyResponse(204);
    }

    if (!isOriginAllowed(req)) {
      return emptyResponse(403);
    }

    // Drop obvious bot/crawler traffic without storing User-Agent
    const ua = req.headers.get("user-agent") || "";
    if (ua && BOT_UA_REGEX.test(ua)) {
      return emptyResponse(204);
    }

    const contentLength = Number(req.headers.get("content-length") || "0");
    if (contentLength > MAX_BODY_BYTES) {
      return emptyResponse(413);
    }

    const rawText = await req.text();
    if (!rawText || rawText.length > MAX_BODY_BYTES) {
      return emptyResponse(400);
    }

    let body: Record<string, unknown>;
    try {
      body = JSON.parse(rawText);
    } catch {
      return emptyResponse(400);
    }

    const pagePath = sanitizePath(body.page_path);
    if (!pagePath) {
      return emptyResponse(204);
    }

    const eventName =
      typeof body.event_name === "string" ? body.event_name.trim() : "";
    if (!ALLOWED_EVENTS.has(eventName)) {
      return emptyResponse(400);
    }

    const mode = body.mode === "aggregate" ? "aggregate" : "consented";
    const toolName = sanitizeText(body.tool_name, 64) || "other";
    const elementId = sanitizeText(body.element_id, 80) || eventName;
    const elementLabel = sanitizeText(body.element_label, 80) || "";
    const skipAggregate = body.skip_aggregate === true;

    const supabase = createSupabaseAdminClient();
    if (!supabase) {
      // Gracefully accept without error if Supabase credentials aren't configured yet
      return emptyResponse(204);
    }

    // Track 1: Strictly cookieless aggregate count (all visitors, zero IDs, zero IP/PII)
    const incrementAggregate = async () => {
      try {
        await supabase.rpc("increment_daily_element_count", {
          p_tool_name: toolName,
          p_page_path: pagePath,
          p_event_name: eventName,
          p_element_id: elementId,
          p_element_label: elementLabel,
        });
      } catch {
        // Non-fatal if analytics_daily_element_counts migration has not been run yet
      }
    };

    if (mode === "aggregate") {
      const aggKey = `agg:${toolName}:${eventName}:${elementId}`;
      if (isRateLimited(aggKey, 300)) {
        return emptyResponse(429);
      }
      await incrementAggregate();
      return emptyResponse(204);
    }

    // Track 2: Consented full movement flow (requires valid ephemeral per-tab flow_id)
    const flowId = typeof body.flow_id === "string" ? body.flow_id.trim() : "";
    if (!UUID_REGEX.test(flowId)) {
      return emptyResponse(400);
    }

    if (isRateLimited(`flow:${flowId}`, 60)) {
      return emptyResponse(429);
    }

    const stepIndexRaw = Number(body.step_index);
    const stepIndex =
      Number.isInteger(stepIndexRaw) && stepIndexRaw >= 1 && stepIndexRaw <= 1000
        ? stepIndexRaw
        : 1;

    const deviceClassRaw =
      typeof body.device_class === "string"
        ? body.device_class.trim().toLowerCase()
        : null;
    const deviceClass =
      deviceClassRaw && ALLOWED_DEVICES.has(deviceClassRaw)
        ? deviceClassRaw
        : null;

    await Promise.all([
      skipAggregate ? Promise.resolve() : incrementAggregate(),
      supabase.from("analytics_events").insert({
        flow_id: flowId,
        step_index: stepIndex,
        page_path: pagePath,
        event_name: eventName,
        tool_name: toolName,
        element_id: elementId,
        element_label: elementLabel || null,
        prev_event_name: sanitizeText(body.prev_event_name, 40),
        prev_element_id: sanitizeText(body.prev_element_id, 80),
        referrer_domain: sanitizeReferrerDomain(body.referrer_domain),
        device_class: deviceClass,
        experiment_id: sanitizeText(body.experiment_id, 64),
        variant: sanitizeText(body.variant, 32),
      }),
    ]);

    return emptyResponse(204);
  } catch {
    return emptyResponse(204);
  }
}
