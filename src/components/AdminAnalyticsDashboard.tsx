"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  BarChart3,
  MousePointerClick,
  Users,
  Send,
  RefreshCw,
  Download,
  LogOut,
  ArrowRight,
  ShieldCheck,
  Search,
  Calendar,
  AlertTriangle,
  Globe2,
  Monitor,
} from "lucide-react";
import { GlassContainer } from "@/components/UIComponents";
import { ThemeToggle } from "@/components/ThemeToggle";

type RangeOption = "today" | "7d" | "30d" | "90d" | "custom";

interface SummaryPayload {
  meta: {
    fromDate: string;
    toDate: string;
    range: string;
    toolFilter: string;
    journeyFrom: string;
    adminEmail: string;
    generatedAt: string;
    truncated: boolean;
    elementCountsTableReady: boolean;
  };
  kpis: {
    totalServerScans: number;
    totalAllVisitorClicks: number;
    totalAllVisitorPageViews: number;
    totalAllVisitorCtaClicks: number;
    totalConsentedEvents: number;
    uniqueFlows: number;
    totalCtaClicks: number;
    contactConversions: number;
    consentedConversions: number;
    topElement: { elementId: string; label: string; clicks: number } | null;
  };
  dailySeries: Array<{
    date: string;
    serverScans: number;
    allVisitorClicks: number;
    allVisitorPageViews: number;
    consentedEvents: number;
    consentedScans: number;
    ctaClicks: number;
    conversions: number;
  }>;
  toolBreakdown: Array<{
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
  }>;
  elementLeaderboard: Array<{
    elementId: string;
    elementLabel: string;
    toolName: string;
    pagePath: string;
    clicks: number;
    activeDays: number;
    sharePct: number;
  }>;
  nextClickTransitions: Array<{
    fromTool: string;
    fromEvent: string;
    fromElement: string;
    toPage: string;
    toTool: string;
    toEvent: string;
    toElement: string;
    toLabel: string;
    count: number;
  }>;
  conversionAttribution: Array<{
    source: string;
    prevElement: string | null;
    count: number;
  }>;
  devices: Array<{ device: string; count: number }>;
  referrers: Array<{ domain: string; count: number }>;
  availableTools: string[];
}

export function AdminAnalyticsDashboard({ adminEmail }: { adminEmail: string }) {
  const router = useRouter();
  const [range, setRange] = useState<RangeOption>("30d");
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");
  const [toolFilter, setToolFilter] = useState("all");
  const [journeyFrom, setJourneyFrom] = useState("all");
  const [elementSearch, setElementSearch] = useState("");
  const [data, setData] = useState<SummaryPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  const loadSummaryData = useCallback(async (signal?: AbortSignal) => {
    const params = new URLSearchParams();
    params.set("range", range);
    params.set("tool", toolFilter);
    params.set("journeyFrom", journeyFrom);
    if (range === "custom" && customFrom && customTo) {
      params.set("from", customFrom);
      params.set("to", customTo);
    }

    const res = await fetch(`/api/admin/analytics/summary?${params.toString()}`, {
      cache: "no-store",
      signal,
    });

    if (res.status === 401) {
      router.replace("/admin/login");
      return { unauthorized: true as const };
    }

    const payload = await res.json();
    if (!res.ok) {
      return { error: (payload.error as string) || "Failed to load analytics summary." };
    }

    return { data: payload as SummaryPayload };
  }, [range, customFrom, customTo, toolFilter, journeyFrom, router]);

  const fetchSummary = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await loadSummaryData();
      if ("unauthorized" in result) return;
      if ("error" in result) {
        setError(result.error || "Failed to load analytics summary.");
        return;
      }
      setData(result.data);
    } catch {
      setError("Network error while loading analytics data.");
    } finally {
      setLoading(false);
    }
  }, [loadSummaryData]);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    loadSummaryData(controller.signal)
      .then((result) => {
        if (cancelled || "unauthorized" in result) return;
        if ("error" in result) {
          setError(result.error || "Failed to load analytics summary.");
        } else {
          setData(result.data);
          setError(null);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled || (err as Error)?.name === "AbortError") return;
        setError("Network error while loading analytics data.");
        setLoading(false);
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [loadSummaryData]);

  const handleSignOut = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  };

  const handleExportCsv = () => {
    if (!data) return;
    const rows = [
      [
        "Date",
        "Server Scans (All Visitors)",
        "All-Visitor Clicks (Cookieless)",
        "All-Visitor Page Views (Cookieless)",
        "CTA Clicks",
        "Opt-In Flow Events",
        "Contact Conversions",
      ],
      ...data.dailySeries.map((d) => [
        d.date,
        String(d.serverScans),
        String(d.allVisitorClicks),
        String(d.allVisitorPageViews),
        String(d.ctaClicks),
        String(d.consentedEvents),
        String(d.conversions),
      ]),
    ];

    const csv = rows.map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cankal-analytics-${data.meta.fromDate}-to-${data.meta.toDate}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredElements =
    data?.elementLeaderboard.filter((el) => {
      const q = elementSearch.trim().toLowerCase();
      if (!q) return true;
      return (
        el.elementId.toLowerCase().includes(q) ||
        el.elementLabel.toLowerCase().includes(q) ||
        el.toolName.toLowerCase().includes(q) ||
        el.pagePath.toLowerCase().includes(q)
      );
    }) || [];

  const maxDailyValue = Math.max(
    1,
    ...(data?.dailySeries.map((d) =>
      Math.max(
        d.serverScans,
        data.meta.elementCountsTableReady ? d.allVisitorClicks : d.consentedEvents
      )
    ) || [1])
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Top Admin Header */}
      <header className="glass rounded-2xl border border-black/10 dark:border-white/10 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563eb] to-[#00f0ff] dark:from-[#b52bff] dark:to-[#00f0ff] text-white flex items-center justify-center shrink-0">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Analytics Command Centre
              </h1>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                <ShieldCheck className="w-3 h-3" /> Private • Non-Indexed
              </span>
            </div>
            <p className="text-xs text-foreground/65">
              Signed in as <strong>{adminEmail}</strong> • Zero PII • Best-of-Both-Worlds UK PECR Split • Europe/London
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => void fetchSummary()}
            disabled={loading}
            className="px-3.5 py-2 rounded-xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={!data}
            className="px-3.5 py-2 rounded-xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="px-3.5 py-2 rounded-xl border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </header>

      {/* Filters Bar */}
      <GlassContainer className="p-4 border border-black/10 dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "today", label: "Today" },
              { id: "7d", label: "7 Days" },
              { id: "30d", label: "30 Days" },
              { id: "90d", label: "90 Days" },
              { id: "custom", label: "Custom" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setRange(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                range === item.id
                  ? "bg-[#2563eb] text-white dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff]"
                  : "bg-black/5 dark:bg-white/5 text-foreground/75 hover:bg-black/10 dark:hover:bg-white/10"
              }`}
            >
              {item.label}
            </button>
          ))}

          {range === "custom" && (
            <div className="flex flex-wrap items-center gap-2 ml-2 text-xs">
              <Calendar className="w-3.5 h-3.5 text-foreground/60" />
              <input
                type="date"
                value={customFrom}
                onChange={(e) => setCustomFrom(e.target.value)}
                className="px-2.5 py-1 rounded-lg bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10"
              />
              <span>to</span>
              <input
                type="date"
                value={customTo}
                onChange={(e) => setCustomTo(e.target.value)}
                className="px-2.5 py-1 rounded-lg bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10"
              />
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <label className="flex items-center gap-2">
            <span className="font-semibold text-foreground/70">Tool / Page:</span>
            <select
              value={toolFilter}
              onChange={(e) => setToolFilter(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#0b0820] border border-black/10 dark:border-white/15 font-medium"
            >
              <option value="all">All Tools &amp; Pages</option>
              {(data?.availableTools || []).map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
        </div>
      </GlassContainer>

      {data && !data.meta.elementCountsTableReady && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            <strong>SQL migration pending:</strong> Run the new{" "}
            <code className="font-mono">analytics_daily_element_counts</code> SQL block from{" "}
            <code className="font-mono">docs/analytics_admin_supabase_plan.md</code> in your Supabase SQL Editor to activate 100%-visitor cookieless button counts. Showing opt-in consented events in the meantime.
          </span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/25 text-rose-600 dark:text-rose-400 text-sm flex items-start gap-2.5">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {data?.meta.truncated && (
        <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-300 text-xs">
          Showing the first 50,000 events in this range. Narrow the date range or select a specific tool for complete detail.
        </div>
      )}

      {/* KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassContainer className="space-y-1.5 border border-black/10 dark:border-white/10">
          <div className="flex items-center justify-between text-xs font-semibold text-foreground/65">
            <span>Server Tool Runs</span>
            <Activity className="w-4 h-4 text-[#2563eb] dark:text-[#00f0ff]" />
          </div>
          <p className="text-3xl font-extrabold text-[#1e3a8a] dark:text-[#00f0ff]">
            {data ? data.kpis.totalServerScans.toLocaleString("en-GB") : "—"}
          </p>
          <p className="text-[11px] text-foreground/60">
            Cookieless API ground truth (all visitors)
          </p>
        </GlassContainer>

        <GlassContainer className="space-y-1.5 border border-black/10 dark:border-white/10">
          <div className="flex items-center justify-between text-xs font-semibold text-foreground/65">
            <span>All-Visitor Clicks &amp; CTAs</span>
            <MousePointerClick className="w-4 h-4 text-[#2563eb] dark:text-[#b52bff]" />
          </div>
          <p className="text-3xl font-extrabold">
            {data ? data.kpis.totalAllVisitorClicks.toLocaleString("en-GB") : "—"}
          </p>
          <p className="text-[11px] text-foreground/60">
            {data
              ? `${data.kpis.totalAllVisitorCtaClicks.toLocaleString("en-GB")} CTAs • ${data.kpis.totalAllVisitorPageViews.toLocaleString("en-GB")} page views`
              : "Cookieless aggregate (no cookies/IDs)"}
          </p>
        </GlassContainer>

        <GlassContainer className="space-y-1.5 border border-black/10 dark:border-white/10">
          <div className="flex items-center justify-between text-xs font-semibold text-foreground/65">
            <span>Opt-In Movement Flows</span>
            <Users className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-3xl font-extrabold">
            {data ? data.kpis.uniqueFlows.toLocaleString("en-GB") : "—"}
          </p>
          <p className="text-[11px] text-foreground/60 truncate">
            {data
              ? `${data.kpis.totalConsentedEvents.toLocaleString("en-GB")} consented events • Top: ${data.kpis.topElement ? `${data.kpis.topElement.elementId} (${data.kpis.topElement.clicks})` : "—"}`
              : "Enables Next-Click journeys"}
          </p>
        </GlassContainer>

        <GlassContainer className="space-y-1.5 border border-black/10 dark:border-white/10">
          <div className="flex items-center justify-between text-xs font-semibold text-foreground/65">
            <span>Contact Conversions</span>
            <Send className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-3xl font-extrabold">
            {data ? data.kpis.contactConversions.toLocaleString("en-GB") : "—"}
          </p>
          <p className="text-[11px] text-foreground/60">
            {data
              ? `All visitors (${data.kpis.consentedConversions} opted-in attributed)`
              : "Enquiries submitted"}
          </p>
        </GlassContainer>
      </section>

      {/* Daily Activity Chart */}
      <GlassContainer className="space-y-4 border border-black/10 dark:border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold">Daily Usage &amp; Click Activity</h2>
            <p className="text-xs text-foreground/65">
              {data ? `${data.meta.fromDate} to ${data.meta.toDate}` : "Loading date window..."}
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#2563eb] dark:bg-[#00f0ff]" />
              Server Scans
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-purple-500/80 dark:bg-[#b52bff]" />
              {data?.meta.elementCountsTableReady ? "All-Visitor Clicks" : "Consented Events"}
            </span>
          </div>
        </div>

        {data && data.dailySeries.length > 0 ? (
          <div className="space-y-3">
            <div className="w-full overflow-x-auto">
              <div className="min-w-[520px] h-52 flex items-end gap-1.5 px-2 pt-6 pb-2 border-b border-black/10 dark:border-white/10">
                {data.dailySeries.map((day, idx) => {
                  const clickMetric = data.meta.elementCountsTableReady
                    ? day.allVisitorClicks
                    : day.consentedEvents;
                  const serverHeight = Math.round((day.serverScans / maxDailyValue) * 100);
                  const clickHeight = Math.round((clickMetric / maxDailyValue) * 100);
                  const isHovered = hoveredDay === idx;
                  return (
                    <div
                      key={day.date}
                      onMouseEnter={() => setHoveredDay(idx)}
                      onMouseLeave={() => setHoveredDay(null)}
                      className="flex-1 flex flex-col items-center gap-1 h-full justify-end group relative"
                    >
                      <div className="w-full flex items-end justify-center gap-0.5 h-full">
                        <div
                          className={`w-1/2 rounded-t transition-all ${
                            isHovered ? "bg-[#1d4ed8] dark:bg-[#00f0ff]" : "bg-[#2563eb]/85 dark:bg-[#00f0ff]/80"
                          }`}
                          style={{ height: `${Math.max(day.serverScans > 0 ? 4 : 0, serverHeight)}%` }}
                        />
                        <div
                          className={`w-1/2 rounded-t transition-all ${
                            isHovered ? "bg-purple-600 dark:bg-[#b52bff]" : "bg-purple-500/75 dark:bg-[#b52bff]/70"
                          }`}
                          style={{ height: `${Math.max(clickMetric > 0 ? 4 : 0, clickHeight)}%` }}
                        />
                      </div>
                      <span className="text-[9px] text-foreground/55 truncate max-w-full">
                        {data.dailySeries.length <= 15 || idx % Math.ceil(data.dailySeries.length / 10) === 0
                          ? day.date.slice(5)
                          : ""}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {hoveredDay !== null && data.dailySeries[hoveredDay] && (
              <div className="text-xs px-3 py-2 rounded-lg bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 flex flex-wrap gap-4">
                <strong>{data.dailySeries[hoveredDay].date}</strong>
                <span>Server Scans: <strong>{data.dailySeries[hoveredDay].serverScans}</strong></span>
                <span>All-Visitor Clicks: <strong>{data.dailySeries[hoveredDay].allVisitorClicks}</strong></span>
                <span>Page Views: <strong>{data.dailySeries[hoveredDay].allVisitorPageViews}</strong></span>
                <span>CTA Clicks: <strong>{data.dailySeries[hoveredDay].ctaClicks}</strong></span>
                <span>Opt-In Events: <strong>{data.dailySeries[hoveredDay].consentedEvents}</strong></span>
                <span>Conversions: <strong>{data.dailySeries[hoveredDay].conversions}</strong></span>
              </div>
            )}
          </div>
        ) : (
          <p className="text-sm text-foreground/60 py-8 text-center">
            {loading ? "Loading daily activity..." : "No daily activity recorded yet for this period."}
          </p>
        )}
      </GlassContainer>

      {/* Per-Tool Usage Breakdown */}
      <GlassContainer className="space-y-4 border border-black/10 dark:border-white/10">
        <div>
          <h2 className="text-lg font-bold">Usage Breakdown by Tool &amp; Page</h2>
          <p className="text-xs text-foreground/65">
            All-visitor cookieless totals (zero cookies/IDs) alongside opt-in flow telemetry (*).
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-black/5 dark:bg-white/5 border-b border-black/10 dark:border-white/10 text-xs uppercase tracking-wider text-foreground/70">
                <th className="py-3 px-4 font-semibold">Tool / Section</th>
                <th className="py-3 px-4 font-semibold text-right">Server Scans</th>
                <th className="py-3 px-4 font-semibold text-right">Page Views</th>
                <th className="py-3 px-4 font-semibold text-right">CTA Clicks</th>
                <th className="py-3 px-4 font-semibold text-right">Button / Tab Clicks</th>
                <th className="py-3 px-4 font-semibold text-right">Opt-In Scans*</th>
                <th className="py-3 px-4 font-semibold text-right">Opt-In Events*</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 dark:divide-white/10">
              {data && data.toolBreakdown.length > 0 ? (
                data.toolBreakdown.map((row) => (
                  <tr key={row.toolName} className="hover:bg-black/[0.03] dark:hover:bg-white/[0.03]">
                    <td className="py-3 px-4 font-semibold">{row.toolName}</td>
                    <td className="py-3 px-4 text-right font-bold text-[#1e3a8a] dark:text-[#00f0ff]">
                      {row.serverScans}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {data.meta.elementCountsTableReady ? row.allVisitorPageViews : row.consentedPageViews}
                    </td>
                    <td className="py-3 px-4 text-right font-semibold">
                      {data.meta.elementCountsTableReady ? row.allVisitorCtaClicks : row.ctaClicks}
                    </td>
                    <td className="py-3 px-4 text-right text-foreground/75">
                      {data.meta.elementCountsTableReady ? row.allVisitorButtonClicks : row.buttonClicks}
                    </td>
                    <td className="py-3 px-4 text-right text-foreground/75">{row.consentedScans}</td>
                    <td className="py-3 px-4 text-right text-foreground/75">{row.totalInteractions}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-foreground/60 text-sm">
                    {loading ? "Loading breakdown..." : "No tool events recorded in this date window yet."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-foreground/55">
          * Opt-in metrics collected only from visitors who granted Analytics consent under UK PECR. Unmarked columns are cookieless aggregate totals across 100% of visitors.
        </p>
      </GlassContainer>

      {/* Element Click Leaderboard */}
      <GlassContainer className="space-y-4 border border-black/10 dark:border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">Clicked Element Leaderboard</h2>
            <p className="text-xs text-foreground/65">
              {data?.meta.elementCountsTableReady
                ? "Cookieless aggregate counts across 100% of visitors (no cookies, no IP/PII, no session IDs)."
                : "Opt-in consented click counts (run the new SQL migration to include 100% of visitors)."}
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-foreground/50 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={elementSearch}
              onChange={(e) => setElementSearch(e.target.value)}
              placeholder="Filter element or tool..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-black/5 dark:bg-white/5 border-b border-black/10 dark:border-white/10 text-xs uppercase tracking-wider text-foreground/70">
                <th className="py-3 px-4 font-semibold">Element ID</th>
                <th className="py-3 px-4 font-semibold">Label</th>
                <th className="py-3 px-4 font-semibold">Tool</th>
                <th className="py-3 px-4 font-semibold text-right">Clicks</th>
                <th className="py-3 px-4 font-semibold text-right">Active Days</th>
                <th className="py-3 px-4 font-semibold text-right">Share %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 dark:divide-white/10">
              {filteredElements.length > 0 ? (
                filteredElements.map((el) => (
                  <tr key={`${el.toolName}-${el.elementId}`} className="hover:bg-black/[0.03] dark:hover:bg-white/[0.03]">
                    <td className="py-3 px-4 font-mono text-xs font-semibold text-[#1e3a8a] dark:text-[#00f0ff]">
                      {el.elementId}
                    </td>
                    <td className="py-3 px-4 text-xs text-foreground/85">{el.elementLabel}</td>
                    <td className="py-3 px-4 text-xs text-foreground/70">{el.toolName}</td>
                    <td className="py-3 px-4 text-right font-bold">{el.clicks}</td>
                    <td className="py-3 px-4 text-right text-foreground/70">{el.activeDays}</td>
                    <td className="py-3 px-4 text-right text-foreground/70">{el.sharePct}%</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-foreground/60 text-sm">
                    {loading ? "Loading clicked elements..." : "No element clicks match your current filters."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </GlassContainer>

      {/* Post-Tool Next-Click Journey Matrix */}
      <GlassContainer className="space-y-4 border border-black/10 dark:border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">Post-Tool Movement (&ldquo;Next Click&rdquo; Flows — Opt-In Only)</h2>
            <p className="text-xs text-foreground/65">
              See which buttons and pages opted-in visitors clicked immediately after interacting with a tool.
            </p>
          </div>
          <label className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-foreground/70">Starting from:</span>
            <select
              value={journeyFrom}
              onChange={(e) => setJourneyFrom(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#0b0820] border border-black/10 dark:border-white/15 font-medium"
            >
              <option value="all">All Tools</option>
              {(data?.availableTools || []).map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-black/5 dark:bg-white/5 border-b border-black/10 dark:border-white/10 text-xs uppercase tracking-wider text-foreground/70">
                <th className="py-3 px-4 font-semibold">From Tool / Action</th>
                <th className="py-3 px-2 font-semibold w-8"></th>
                <th className="py-3 px-4 font-semibold">Next Clicked Element / Page</th>
                <th className="py-3 px-4 font-semibold text-right">Transitions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 dark:divide-white/10">
              {data && data.nextClickTransitions.length > 0 ? (
                data.nextClickTransitions.map((tr, i) => (
                  <tr key={`${tr.fromTool}-${tr.fromElement}-${tr.toElement}-${i}`} className="hover:bg-black/[0.03] dark:hover:bg-white/[0.03]">
                    <td className="py-3 px-4">
                      <span className="text-xs font-semibold block">{tr.fromTool}</span>
                      <span className="font-mono text-[11px] text-foreground/65">{tr.fromElement}</span>
                    </td>
                    <td className="py-3 px-2 text-center text-[#2563eb] dark:text-[#00f0ff]">
                      <ArrowRight className="w-4 h-4 mx-auto" />
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-xs font-semibold block">
                        {tr.toLabel} <span className="text-foreground/50 font-normal">({tr.toPage})</span>
                      </span>
                      <span className="font-mono text-[11px] text-foreground/65">
                        {tr.toTool} • {tr.toElement}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-[#1e3a8a] dark:text-[#00f0ff]">
                      {tr.count}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-foreground/60 text-sm">
                    {loading ? "Loading visitor transitions..." : "No sequential movement transitions recorded yet."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </GlassContainer>

      {/* Attribution, Devices & Referrers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassContainer className="space-y-3 border border-black/10 dark:border-white/10">
          <h3 className="text-base font-bold flex items-center gap-2">
            <Send className="w-4 h-4 text-amber-500" />
            Opt-In Conversion Attribution
          </h3>
          {data && data.conversionAttribution.length > 0 ? (
            <ul className="space-y-2 text-xs">
              {data.conversionAttribution.map((item, idx) => (
                <li key={`${item.source}-${idx}`} className="flex items-center justify-between gap-2 py-1.5 border-b border-black/5 dark:border-white/5 last:border-0">
                  <span className="truncate font-medium">{item.source}</span>
                  <span className="font-bold text-[#1e3a8a] dark:text-[#00f0ff] shrink-0">{item.count}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-foreground/60 py-4">No attributed form submissions yet.</p>
          )}
        </GlassContainer>

        <GlassContainer className="space-y-3 border border-black/10 dark:border-white/10">
          <h3 className="text-base font-bold flex items-center gap-2">
            <Monitor className="w-4 h-4 text-[#2563eb] dark:text-[#00f0ff]" />
            Device Classes (Opt-In)
          </h3>
          {data && data.devices.length > 0 ? (
            <ul className="space-y-2 text-xs">
              {data.devices.map((item) => (
                <li key={item.device} className="flex items-center justify-between gap-2 py-1.5 border-b border-black/5 dark:border-white/5 last:border-0">
                  <span className="capitalize font-medium">{item.device}</span>
                  <span className="font-bold">{item.count}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-foreground/60 py-4">No device stats yet.</p>
          )}
        </GlassContainer>

        <GlassContainer className="space-y-3 border border-black/10 dark:border-white/10">
          <h3 className="text-base font-bold flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-emerald-500" />
            Top Referrer Domains (Opt-In)
          </h3>
          {data && data.referrers.length > 0 ? (
            <ul className="space-y-2 text-xs">
              {data.referrers.map((item) => (
                <li key={item.domain} className="flex items-center justify-between gap-2 py-1.5 border-b border-black/5 dark:border-white/5 last:border-0">
                  <span className="truncate font-medium">{item.domain}</span>
                  <span className="font-bold">{item.count}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-foreground/60 py-4">No external referrers recorded yet.</p>
          )}
        </GlassContainer>
      </div>
    </div>
  );
}
