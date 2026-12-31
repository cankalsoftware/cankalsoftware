import { NextRequest, NextResponse } from "next/server";
import {
  createSupabaseAdminClient,
  getAuthenticatedAdmin,
} from "@/lib/supabaseServer";

interface AnalyticsEventRow {
  event_date: string;
  flow_id: string;
  step_index: number;
  page_path: string;
  event_name: string;
  tool_name: string | null;
  element_id: string | null;
  element_label: string | null;
  prev_event_name: string | null;
  prev_element_id: string | null;
  device_class: string | null;
  referrer_domain: string | null;
}

interface DailyToolCountRow {
  event_date: string;
  tool_name: string;
  outcome: string;
  total_count: number;
}

interface DailyElementCountRow {
  event_date: string;
  tool_name: string;
  page_path: string;
  event_name: string;
  element_id: string;
  element_label: string;
  total_count: number;
}

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function getLondonDateString(date: Date): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(date);
}

function addDays(baseDateStr: string, deltaDays: number): string {
  const [y, m, d] = baseDateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return dt.toISOString().slice(0, 10);
}

function enumerateDates(fromDate: string, toDate: string): string[] {
  const dates: string[] = [];
  let current = fromDate;
  let guard = 0;
  while (current <= toDate && guard < 366) {
    dates.push(current);
    current = addDays(current, 1);
    guard += 1;
  }
  return dates;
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

export async function GET(req: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin.authenticated) {
    return noStoreJson(
      { error: admin.needsMfa ? "MFA verification required." : "Unauthorised." },
      401
    );
  }

  const supabase = createSupabaseAdminClient();
  if (!supabase) {
    return noStoreJson(
      { error: "Supabase service credentials are not configured." },
      503
    );
  }

  const searchParams = req.nextUrl.searchParams;
  const range = searchParams.get("range") || "30d";
  const toolFilter = (searchParams.get("tool") || "all").trim().toLowerCase();
  const journeyFrom = (searchParams.get("journeyFrom") || "all").trim().toLowerCase();

  const today = getLondonDateString(new Date());
  let fromDate = addDays(today, -29);
  let toDate = today;

  if (range === "today") {
    fromDate = today;
  } else if (range === "7d") {
    fromDate = addDays(today, -6);
  } else if (range === "30d") {
    fromDate = addDays(today, -29);
  } else if (range === "90d") {
    fromDate = addDays(today, -89);
  } else if (range === "custom") {
    const rawFrom = searchParams.get("from") || "";
    const rawTo = searchParams.get("to") || "";
    if (DATE_REGEX.test(rawFrom) && DATE_REGEX.test(rawTo) && rawFrom <= rawTo) {
      fromDate = rawFrom;
      toDate = rawTo;
    }
  }

  try {
    // 1. Cookieless server-side daily tool API aggregates
    let serverCountsQuery = supabase
      .from("analytics_daily_tool_counts")
      .select("event_date, tool_name, outcome, total_count")
      .gte("event_date", fromDate)
      .lte("event_date", toDate)
      .order("event_date", { ascending: true });

    if (toolFilter !== "all") {
      serverCountsQuery = serverCountsQuery.eq("tool_name", toolFilter);
    }

    // 2. Cookieless daily element/button aggregate counts (100% of visitors, zero IDs/PII)
    let elementCountsQuery = supabase
      .from("analytics_daily_element_counts")
      .select("event_date, tool_name, page_path, event_name, element_id, element_label, total_count")
      .gte("event_date", fromDate)
      .lte("event_date", toDate)
      .order("event_date", { ascending: true })
      .limit(50000);

    if (toolFilter !== "all") {
      elementCountsQuery = elementCountsQuery.eq("tool_name", toolFilter);
    }

    // 3. Opt-in consented interaction & movement flow events
    let eventsQuery = supabase
      .from("analytics_events")
      .select(
        "event_date, flow_id, step_index, page_path, event_name, tool_name, element_id, element_label, prev_event_name, prev_element_id, device_class, referrer_domain"
      )
      .gte("event_date", fromDate)
      .lte("event_date", toDate)
      .order("created_at", { ascending: true })
      .limit(50000);

    if (toolFilter !== "all") {
      eventsQuery = eventsQuery.eq("tool_name", toolFilter);
    }

    const [countsRes, elementCountsRes, eventsRes] = await Promise.all([
      serverCountsQuery,
      elementCountsQuery,
      eventsQuery,
    ]);

    if (countsRes.error) {
      return noStoreJson(
        { error: `Failed to read server counters: ${countsRes.error.message}` },
        500
      );
    }
    if (eventsRes.error) {
      return noStoreJson(
        { error: `Failed to read analytics events: ${eventsRes.error.message}` },
        500
      );
    }

    // Graceful fallback if analytics_daily_element_counts SQL migration has not been executed yet
    const elementCountsTableReady = !elementCountsRes.error;
    const dailyElementCounts = elementCountsTableReady
      ? ((elementCountsRes.data || []) as DailyElementCountRow[])
      : [];

    const serverCounts = (countsRes.data || []) as DailyToolCountRow[];
    const events = (eventsRes.data || []) as AnalyticsEventRow[];

    // Fetch unfiltered flow sequences when building post-tool transitions if toolFilter is active
    let journeyEvents = events;
    if (toolFilter !== "all" || journeyFrom !== "all") {
      const { data: fullEvents } = await supabase
        .from("analytics_events")
        .select(
          "event_date, flow_id, step_index, page_path, event_name, tool_name, element_id, element_label, prev_event_name, prev_element_id, device_class, referrer_domain"
        )
        .gte("event_date", fromDate)
        .lte("event_date", toDate)
        .order("flow_id", { ascending: true })
        .order("step_index", { ascending: true })
        .limit(50000);
      if (fullEvents) {
        journeyEvents = fullEvents as AnalyticsEventRow[];
      }
    }

    // Daily series initialisation
    const dateList = enumerateDates(fromDate, toDate);
    const dailyMap = new Map<
      string,
      {
        date: string;
        serverScans: number;
        allVisitorClicks: number;
        allVisitorPageViews: number;
        consentedEvents: number;
        consentedScans: number;
        ctaClicks: number;
        conversions: number;
      }
    >();

    for (const d of dateList) {
      dailyMap.set(d, {
        date: d,
        serverScans: 0,
        allVisitorClicks: 0,
        allVisitorPageViews: 0,
        consentedEvents: 0,
        consentedScans: 0,
        ctaClicks: 0,
        conversions: 0,
      });
    }

    // Tool breakdown map
    const toolMap = new Map<
      string,
      {
        toolName: string;
        serverScans: number;
        serverErrors: number;
        allVisitorPageViews: number;
        allVisitorCtaClicks: number;
        allVisitorButtonClicks: number;
        consentedPageViews: number;
        consentedScans: number;
        ctaClicks: number;
        buttonClicks: number;
        totalInteractions: number;
      }
    >();

    const ensureTool = (name: string) => {
      let entry = toolMap.get(name);
      if (!entry) {
        entry = {
          toolName: name,
          serverScans: 0,
          serverErrors: 0,
          allVisitorPageViews: 0,
          allVisitorCtaClicks: 0,
          allVisitorButtonClicks: 0,
          consentedPageViews: 0,
          consentedScans: 0,
          ctaClicks: 0,
          buttonClicks: 0,
          totalInteractions: 0,
        };
        toolMap.set(name, entry);
      }
      return entry;
    };

    const availableToolsSet = new Set<string>();
    let totalServerScans = 0;

    for (const row of serverCounts) {
      availableToolsSet.add(row.tool_name);
      const t = ensureTool(row.tool_name);
      const day = dailyMap.get(row.event_date);

      if (row.outcome === "completed") {
        t.serverScans += row.total_count;
        totalServerScans += row.total_count;
        if (day) day.serverScans += row.total_count;
      } else if (row.outcome === "error") {
        t.serverErrors += row.total_count;
      }
    }

    // Track aggregates & leaderboard
    const flowIds = new Set<string>();
    const elementMap = new Map<
      string,
      {
        elementId: string;
        elementLabel: string;
        toolName: string;
        pagePath: string;
        clicks: number;
        days: Set<string>;
      }
    >();

    const conversionMap = new Map<
      string,
      { source: string; prevElement: string | null; count: number }
    >();

    const deviceCounts = new Map<string, number>();
    const referrerCounts = new Map<string, number>();

    let totalAllVisitorClicks = 0;
    let totalAllVisitorPageViews = 0;
    let totalAllVisitorCtaClicks = 0;
    let allVisitorConversions = 0;

    let totalCtaClicks = 0;
    let consentedConversions = 0;
    let totalElementClicks = 0;

    // Aggregate from cookieless analytics_daily_element_counts when available
    if (elementCountsTableReady) {
      for (const row of dailyElementCounts) {
        const tName = row.tool_name || "other";
        availableToolsSet.add(tName);
        const t = ensureTool(tName);
        const day = dailyMap.get(row.event_date);
        const count = Number(row.total_count) || 0;

        if (row.event_name === "page_view") {
          t.allVisitorPageViews += count;
          totalAllVisitorPageViews += count;
          if (day) day.allVisitorPageViews += count;
        } else {
          totalAllVisitorClicks += count;
          if (day) day.allVisitorClicks += count;

          if (row.event_name === "cta_click") {
            t.allVisitorCtaClicks += count;
            totalAllVisitorCtaClicks += count;
            if (day) day.ctaClicks += count;
          } else if (row.event_name === "form_submitted") {
            allVisitorConversions += count;
            if (day) day.conversions += count;
          } else if (
            row.event_name === "button_click" ||
            row.event_name === "tab_switch" ||
            row.event_name === "book_action"
          ) {
            t.allVisitorButtonClicks += count;
          }

          // Populate all-visitor clicked element leaderboard
          totalElementClicks += count;
          const elKey = `${tName}::${row.element_id}`;
          const existing = elementMap.get(elKey);
          if (existing) {
            existing.clicks += count;
            existing.days.add(row.event_date);
            if (!existing.elementLabel && row.element_label) {
              existing.elementLabel = row.element_label;
            }
          } else {
            elementMap.set(elKey, {
              elementId: row.element_id,
              elementLabel: row.element_label || row.element_id,
              toolName: tName,
              pagePath: row.page_path,
              clicks: count,
              days: new Set([row.event_date]),
            });
          }
        }
      }
    }

    // Aggregate opt-in consented events for movement flows, devices, referrers & attribution
    for (const ev of events) {
      const tName = ev.tool_name || "other";
      availableToolsSet.add(tName);
      flowIds.add(ev.flow_id);

      const day = dailyMap.get(ev.event_date);
      if (day) day.consentedEvents += 1;

      const t = ensureTool(tName);
      t.totalInteractions += 1;

      if (ev.device_class) {
        deviceCounts.set(ev.device_class, (deviceCounts.get(ev.device_class) || 0) + 1);
      }
      if (ev.referrer_domain && ev.referrer_domain !== "internal") {
        referrerCounts.set(
          ev.referrer_domain,
          (referrerCounts.get(ev.referrer_domain) || 0) + 1
        );
      }

      if (ev.event_name === "page_view") {
        t.consentedPageViews += 1;
      } else if (ev.event_name === "tool_scan_completed") {
        t.consentedScans += 1;
        if (day) day.consentedScans += 1;
      } else if (ev.event_name === "cta_click") {
        t.ctaClicks += 1;
        totalCtaClicks += 1;
        if (!elementCountsTableReady && day) day.ctaClicks += 1;
      } else if (
        ev.event_name === "button_click" ||
        ev.event_name === "tab_switch" ||
        ev.event_name === "book_action"
      ) {
        t.buttonClicks += 1;
      } else if (ev.event_name === "form_submitted") {
        consentedConversions += 1;
        if (!elementCountsTableReady && day) day.conversions += 1;
        const src = ev.element_label || "direct_contact";
        const key = `${src}::${ev.prev_element_id || ""}`;
        const existing = conversionMap.get(key);
        if (existing) {
          existing.count += 1;
        } else {
          conversionMap.set(key, {
            source: src,
            prevElement: ev.prev_element_id,
            count: 1,
          });
        }
      }

      // Fallback to consented events only when new aggregate table is not ready yet
      if (!elementCountsTableReady && ev.event_name !== "page_view" && ev.element_id) {
        totalElementClicks += 1;
        const elKey = `${tName}::${ev.element_id}`;
        const existing = elementMap.get(elKey);
        if (existing) {
          existing.clicks += 1;
          existing.days.add(ev.event_date);
        } else {
          elementMap.set(elKey, {
            elementId: ev.element_id,
            elementLabel: ev.element_label || ev.element_id,
            toolName: tName,
            pagePath: ev.page_path,
            clicks: 1,
            days: new Set([ev.event_date]),
          });
        }
      }
    }

    // Build sequential post-tool / next-click transition matrix (opt-in flows only)
    const flows = new Map<string, AnalyticsEventRow[]>();
    for (const ev of journeyEvents) {
      let arr = flows.get(ev.flow_id);
      if (!arr) {
        arr = [];
        flows.set(ev.flow_id, arr);
      }
      arr.push(ev);
    }

    const transitionMap = new Map<
      string,
      {
        fromTool: string;
        fromEvent: string;
        fromElement: string;
        toPage: string;
        toTool: string;
        toEvent: string;
        toElement: string;
        toLabel: string;
        count: number;
      }
    >();

    for (const seq of flows.values()) {
      seq.sort((a, b) => a.step_index - b.step_index);
      for (let i = 0; i < seq.length - 1; i += 1) {
        const curr = seq[i];
        const next = seq[i + 1];
        const currTool = curr.tool_name || "other";
        const currEl = curr.element_id || curr.event_name;

        if (
          curr.event_name === "page_view" &&
          next.event_name === "page_view" &&
          curr.page_path === next.page_path
        ) {
          continue;
        }

        if (journeyFrom !== "all" && currTool !== journeyFrom) continue;
        if (journeyFrom === "all" && toolFilter !== "all" && currTool !== toolFilter) {
          continue;
        }

        const nextTool = next.tool_name || "other";
        const nextEl = next.element_id || next.event_name;
        const tKey = `${currTool}|${currEl}->${nextTool}|${next.event_name}|${nextEl}`;
        const existing = transitionMap.get(tKey);
        if (existing) {
          existing.count += 1;
        } else {
          transitionMap.set(tKey, {
            fromTool: currTool,
            fromEvent: curr.event_name,
            fromElement: currEl,
            toPage: next.page_path,
            toTool: nextTool,
            toEvent: next.event_name,
            toElement: nextEl,
            toLabel: next.element_label || nextEl,
            count: 1,
          });
        }
      }
    }

    const elementLeaderboard = Array.from(elementMap.values())
      .map((item) => ({
        elementId: item.elementId,
        elementLabel: item.elementLabel,
        toolName: item.toolName,
        pagePath: item.pagePath,
        clicks: item.clicks,
        activeDays: item.days.size,
        sharePct:
          totalElementClicks > 0
            ? Math.round((item.clicks / totalElementClicks) * 1000) / 10
            : 0,
      }))
      .sort((a, b) => b.clicks - a.clicks)
      .slice(0, 50);

    const toolBreakdown = Array.from(toolMap.values()).sort(
      (a, b) =>
        b.serverScans +
        b.allVisitorPageViews +
        b.allVisitorCtaClicks +
        b.allVisitorButtonClicks +
        b.totalInteractions -
        (a.serverScans +
          a.allVisitorPageViews +
          a.allVisitorCtaClicks +
          a.allVisitorButtonClicks +
          a.totalInteractions)
    );

    const nextClickTransitions = Array.from(transitionMap.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 30);

    const conversionAttribution = Array.from(conversionMap.values()).sort(
      (a, b) => b.count - a.count
    );

    const dailySeries = Array.from(dailyMap.values());
    const topElement = elementLeaderboard[0] || null;

    return noStoreJson({
      meta: {
        fromDate,
        toDate,
        range,
        toolFilter,
        journeyFrom,
        adminEmail: admin.email,
        generatedAt: new Date().toISOString(),
        truncated: events.length >= 50000,
        elementCountsTableReady,
      },
      kpis: {
        totalServerScans,
        totalAllVisitorClicks: elementCountsTableReady
          ? totalAllVisitorClicks
          : totalElementClicks,
        totalAllVisitorPageViews: elementCountsTableReady
          ? totalAllVisitorPageViews
          : events.filter((e) => e.event_name === "page_view").length,
        totalAllVisitorCtaClicks: elementCountsTableReady
          ? totalAllVisitorCtaClicks
          : totalCtaClicks,
        totalConsentedEvents: events.length,
        uniqueFlows: flowIds.size,
        totalCtaClicks,
        contactConversions: elementCountsTableReady
          ? allVisitorConversions
          : consentedConversions,
        consentedConversions,
        topElement: topElement
          ? {
              elementId: topElement.elementId,
              label: topElement.elementLabel,
              clicks: topElement.clicks,
            }
          : null,
      },
      dailySeries,
      toolBreakdown,
      elementLeaderboard,
      nextClickTransitions,
      conversionAttribution,
      devices: Array.from(deviceCounts.entries())
        .map(([device, count]) => ({ device, count }))
        .sort((a, b) => b.count - a.count),
      referrers: Array.from(referrerCounts.entries())
        .map(([domain, count]) => ({ domain, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10),
      availableTools: Array.from(availableToolsSet).sort(),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Query error";
    return noStoreJson({ error: `Analytics query failed: ${message}` }, 500);
  }
}
