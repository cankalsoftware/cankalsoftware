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
  const lastTrackedPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (isPrivatePath(pathname)) return;
    if (!hasAnalyticsConsent()) return;
    if (lastTrackedPathRef.current === pathname) return;

    lastTrackedPathRef.current = pathname;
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
        lastTrackedPathRef.current = null;
        return;
      }

      const currentPath = window.location.pathname || "/";
      if (isPrivatePath(currentPath)) return;
      if (lastTrackedPathRef.current === currentPath) return;

      lastTrackedPathRef.current = currentPath;
      trackEvent({
        eventName: "page_view",
        pagePath: currentPath,
        toolName: resolveToolName(currentPath),
        elementId: "page_load_after_consent",
        elementLabel: currentPath,
      });
    };

    window.addEventListener("cankal:consent-updated", handleConsentChange);
    return () => {
      window.removeEventListener("cankal:consent-updated", handleConsentChange);
    };
  }, []);

  return null;
}
