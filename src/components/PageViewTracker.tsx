"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  clearAnalyticsFlowState,
  hasAnalyticsConsent,
  isPrivatePath,
  resolveToolName,
  trackEvent,
} from "@/lib/analytics";

export function PageViewTracker() {
  const pathname = usePathname() || "/";
  const lastAggregatePathRef = useRef<string | null>(null);
  const lastConsentedPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (isPrivatePath(pathname)) return;
    if (lastAggregatePathRef.current === pathname) return;

    const consented = hasAnalyticsConsent();
    lastAggregatePathRef.current = pathname;
    if (consented) {
      lastConsentedPathRef.current = pathname;
    }

    // Without consent: sends strictly cookieless aggregate page_view only.
    // With consent: sends aggregate count + consented tab flow event + GA4.
    trackEvent({
      eventName: "page_view",
      pagePath: pathname,
      toolName: resolveToolName(pathname),
      elementId: "page_load",
      elementLabel: pathname,
    });
  }, [pathname]);

  useEffect(() => {
    const handleConsentChange = (event: Event) => {
      const customEvent = event as CustomEvent<{ analytics?: boolean }>;
      const granted = customEvent.detail?.analytics === true;

      if (!granted) {
        clearAnalyticsFlowState();
        lastConsentedPathRef.current = null;
        return;
      }

      const currentPath = window.location.pathname || "/";
      if (isPrivatePath(currentPath)) return;
      if (lastConsentedPathRef.current === currentPath) return;

      lastConsentedPathRef.current = currentPath;
      // Seed the opted-in journey flow without double-counting the aggregate page_view
      trackEvent({
        eventName: "page_view",
        pagePath: currentPath,
        toolName: resolveToolName(currentPath),
        elementId: "page_load_after_consent",
        elementLabel: currentPath,
        skipAggregate: lastAggregatePathRef.current === currentPath,
      });
    };

    window.addEventListener("cankal:consent-updated", handleConsentChange);
    return () => {
      window.removeEventListener("cankal:consent-updated", handleConsentChange);
    };
  }, []);

  return null;
}
