"use client";

export type AnalyticsEventName =
  | "page_view"
  | "tool_scan_started"
  | "tool_scan_completed"
  | "button_click"
  | "tab_switch"
  | "cta_click"
  | "book_action"
  | "form_submitted";

export interface TrackEventInput {
  eventName: AnalyticsEventName;
  toolName?: string;
  elementId?: string;
  elementLabel?: string;
  pagePath?: string;
  experimentId?: string;
  variant?: string;
}

const CONSENT_STORAGE_KEY = "cankal_cookie_consent_v2";
const FLOW_ID_KEY = "cankal_analytics_flow_id";
const STEP_INDEX_KEY = "cankal_analytics_step_index";
const LAST_EVENT_KEY = "cankal_analytics_last_event";

export function isPrivatePath(pathname: string): boolean {
  return (
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname === "/book/companion" ||
    pathname.startsWith("/book/companion/")
  );
}

export function clearAnalyticsFlowState(): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(FLOW_ID_KEY);
    sessionStorage.removeItem(STEP_INDEX_KEY);
    sessionStorage.removeItem(LAST_EVENT_KEY);
  } catch {
    // Ignore storage access errors
  }
}

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { analytics?: boolean };
    return parsed?.analytics === true;
  } catch {
    return false;
  }
}

export function resolveToolName(pathname: string): string {
  const clean = pathname.split("?")[0]?.split("#")[0] || "/";
  if (clean === "/") return "home";
  if (clean.startsWith("/aeo-scanner")) return "aeo-scanner";
  if (clean.startsWith("/health-check")) return "health-check";
  if (clean.startsWith("/vulnerability-check")) return "vulnerability-check";
  if (clean.startsWith("/cve-tracker")) return "cve-tracker";
  if (clean.startsWith("/owasp-check")) return "owasp-check";
  if (clean.startsWith("/email-analysis")) return "email-analysis";
  if (clean.startsWith("/ai-governance")) return "ai-governance";
  if (clean.startsWith("/price-guide")) return "price-guide";
  if (clean.startsWith("/book")) return "book";
  if (clean.startsWith("/contact")) return "contact";
  if (clean.startsWith("/about")) return "about";
  if (clean.startsWith("/privacy-policy") || clean.startsWith("/cookie-policy") || clean.startsWith("/terms-of-service") || clean.startsWith("/acceptable-use") || clean.startsWith("/service-level-agreement")) {
    return "legal";
  }
  return "other";
}

function getDeviceClass(): "desktop" | "tablet" | "mobile" {
  const width = window.innerWidth;
  if (width < 768) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

function getReferrerDomain(): string {
  try {
    if (!document.referrer) return "direct";
    const host = new URL(document.referrer).hostname.toLowerCase();
    if (!host || host === window.location.hostname.toLowerCase()) {
      return "internal";
    }
    return host.slice(0, 100);
  } catch {
    return "direct";
  }
}

function generateUuid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  // RFC 4122 v4 fallback for older environments
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function getOrAdvanceFlow(eventName: AnalyticsEventName, elementId?: string) {
  let flowId = sessionStorage.getItem(FLOW_ID_KEY);
  if (!flowId) {
    flowId = generateUuid();
    sessionStorage.setItem(FLOW_ID_KEY, flowId);
  }

  const prevStep = Number(sessionStorage.getItem(STEP_INDEX_KEY) || "0");
  const stepIndex = Number.isFinite(prevStep) && prevStep >= 0 ? Math.min(prevStep + 1, 1000) : 1;
  sessionStorage.setItem(STEP_INDEX_KEY, String(stepIndex));

  let prevEventName: string | null = null;
  let prevElementId: string | null = null;
  const rawLast = sessionStorage.getItem(LAST_EVENT_KEY);
  if (rawLast) {
    try {
      const parsed = JSON.parse(rawLast) as { eventName?: string; elementId?: string };
      prevEventName = parsed.eventName || null;
      prevElementId = parsed.elementId || null;
    } catch {
      // Ignore malformed state
    }
  }

  sessionStorage.setItem(
    LAST_EVENT_KEY,
    JSON.stringify({
      eventName,
      elementId: elementId || null,
    })
  );

  return { flowId, stepIndex, prevEventName, prevElementId };
}

/**
 * Unified first-party + GA4 event tracker.
 * Strictly gated behind UK PECR Analytics consent and excluded from /admin and /book/companion.
 * Never pass names, emails, raw URLs/domains, or user-typed text into this helper.
 */
export function trackEvent(input: TrackEventInput): void {
  if (typeof window === "undefined") return;

  const rawPath = input.pagePath || window.location.pathname;
  const cleanPath = (rawPath.split("?")[0]?.split("#")[0] || "/").slice(0, 160);

  if (isPrivatePath(cleanPath)) return;

  if (!hasAnalyticsConsent()) {
    clearAnalyticsFlowState();
    return;
  }

  const toolName = (input.toolName || resolveToolName(cleanPath)).slice(0, 64);
  const elementId = input.elementId?.trim().slice(0, 80) || undefined;
  const elementLabel = input.elementLabel?.trim().slice(0, 80) || undefined;

  let flowData: {
    flowId: string;
    stepIndex: number;
    prevEventName: string | null;
    prevElementId: string | null;
  };

  try {
    flowData = getOrAdvanceFlow(input.eventName, elementId);
  } catch {
    return;
  }

  const payload = {
    flow_id: flowData.flowId,
    step_index: flowData.stepIndex,
    page_path: cleanPath,
    event_name: input.eventName,
    tool_name: toolName,
    element_id: elementId || null,
    element_label: elementLabel || null,
    prev_event_name: flowData.prevEventName,
    prev_element_id: flowData.prevElementId,
    referrer_domain: getReferrerDomain(),
    device_class: getDeviceClass(),
    experiment_id: input.experimentId?.slice(0, 64) || null,
    variant: input.variant?.slice(0, 32) || null,
  };

  const jsonBody = JSON.stringify(payload);

  // Send non-blocking beacon to same-origin collector
  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([jsonBody], { type: "application/json" });
      const sent = navigator.sendBeacon("/api/analytics/collect", blob);
      if (!sent) {
        void fetch("/api/analytics/collect", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: jsonBody,
          keepalive: true,
        }).catch(() => {});
      }
    } else {
      void fetch("/api/analytics/collect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: jsonBody,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // Analytics must never interrupt UX
  }

  // Mirror custom event to GA4 in parallel
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", input.eventName, {
        tool_name: toolName,
        element_id: elementId,
        element_label: elementLabel,
        page_path: cleanPath,
      });
    }
  } catch {
    // Ignore GA errors
  }
}
