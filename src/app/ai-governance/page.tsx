"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { GlassContainer } from "@/components/UIComponents";
import {
  GOVERNANCE_KEY_METRICS,
  SHADOW_AI_FINDINGS,
  EU_AI_ACT_TIMELINE,
  EU_AI_ACT_PENALTIES,
  UK_GOVERNANCE_PILLARS,
  OWASP_LLM_RISKS,
  OWASP_AGENTIC_THREATS,
  GOVERNANCE_FRAMEWORKS,
  COMPLIANCE_TOOL_MATRIX,
  READINESS_CHECKLIST,
} from "@/data/aiGovernanceReport";
import {
  Scale,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Circle,
  Lock,
  Bot,
  Activity,
  Flame,
  Mail,
  BookOpen,
  Globe2,
  FileCheck2,
  EyeOff,
  Cpu,
  Layers,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";

type RegTab = "both" | "eu" | "uk";
type ThreatTab = "llm" | "agentic";

export default function AiGovernancePage() {
  const [regTab, setRegTab] = useState<RegTab>("both");
  const [threatTab, setThreatTab] = useState<ThreatTab>("llm");
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => {
      const nextVal = !prev[id];
      const updated = { ...prev, [id]: nextVal };
      trackEvent({
        eventName: "button_click",
        toolName: "ai-governance",
        elementId: `aigov_check_${id}`,
        elementLabel: nextVal ? "Control Checked" : "Control Unchecked",
      });
      const count = READINESS_CHECKLIST.filter((i) => updated[i.id]).length;
      if (count === READINESS_CHECKLIST.length) {
        trackEvent({
          eventName: "tool_scan_completed",
          toolName: "ai-governance",
          elementId: "aigov_selfcheck_done",
          elementLabel: "Readiness Check 100%",
        });
      }
      return updated;
    });
  };

  const completedCount = useMemo(
    () => READINESS_CHECKLIST.filter((item) => checkedIds[item.id]).length,
    [checkedIds]
  );

  const readinessScore = Math.round(
    (completedCount / READINESS_CHECKLIST.length) * 100
  );

  const maturityProfile = useMemo(() => {
    if (readinessScore >= 85) {
      return {
        label: "Audit-Ready Governance",
        color: "text-emerald-600 dark:text-emerald-400",
        barColor: "bg-emerald-500",
        summary:
          "Strong technical and regulatory alignment across EU AI Act transparency, UK GDPR, OWASP AI defences, and Human-in-the-Loop accountability.",
      };
    }
    if (readinessScore >= 50) {
      return {
        label: "Developing Controls",
        color: "text-[#2563eb] dark:text-[#00f0ff]",
        barColor: "bg-[#2563eb] dark:bg-[#00f0ff]",
        summary:
          "Core foundations exist, yet Shadow AI visibility, agent sandboxing, or regulatory evidence gaps expose the organisation to avoidable compliance and breach risk.",
      };
    }
    return {
      label: "High Shadow AI & Regulatory Exposure",
      color: "text-red-600 dark:text-rose-400",
      barColor: "bg-red-500",
      summary:
        "Critical governance gaps detected. Prioritise sanctioned enterprise AI enablement, baseline security hardening, and formal AI usage policies immediately.",
    };
  }, [readinessScore]);

  const toolIcons: Record<string, typeof Bot> = {
    "/aeo-scanner": Bot,
    "/health-check": Activity,
    "/vulnerability-check": ShieldAlert,
    "/cve-tracker": Flame,
    "/owasp-check": ShieldCheck,
    "/email-analysis": Mail,
    "/book": BookOpen,
  };

  const activeThreats =
    threatTab === "llm" ? OWASP_LLM_RISKS : OWASP_AGENTIC_THREATS;

  return (
    <div className="pt-4 pb-16 md:pt-6 md:pb-20 flex flex-col gap-20">
      {/* 1. Executive Hero */}
      <section className="pt-2 sm:pt-4 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto space-y-6"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full glass border border-[#2563eb]/30 dark:border-[#b52bff]/30 text-xs sm:text-sm font-semibold">
            <Scale className="w-4 h-4 text-[#2563eb] dark:text-[#00f0ff]" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#2563eb] to-[#1e3a8a] dark:from-[#b52bff] dark:to-[#00f0ff]">
              2026 Security &amp; Governance Report • EU AI Act • UK NCSC • OWASP • ISO 42001
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.1]">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-gray-800 to-[#2563eb] dark:from-white dark:via-slate-100 dark:to-[#00f0ff]">
              AI Security, Regulation &amp; Governance
            </span>
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            AI adoption in the workplace has surged ahead of security controls, whilst active EU AI Act enforcement, UK NCSC &amp; ICO expectations, and agentic threats reshape enterprise risk. This report translates global AI governance into verifiable engineering controls across Cankal Software&apos;s live security toolset.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 justify-center pt-1">
            <a
              href="#compliance-tools"
              className="px-7 py-3.5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] dark:hover:opacity-90 text-white font-semibold transition-all shadow-[0_0_20px_rgba(37,99,235,0.35)] dark:shadow-[0_0_20px_rgba(0,240,255,0.35)] flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              Verify Compliance With Our Tools
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#readiness-check"
              className="px-7 py-3.5 rounded-xl glass glass-hover font-semibold transition-all flex items-center justify-center gap-2 border border-black/10 dark:border-white/15"
            >
              <FileCheck2 className="w-4 h-4 text-[#2563eb] dark:text-[#00f0ff]" />
              Run Readiness Self-Check
            </a>
          </div>
        </motion.div>

        {/* Headline Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {GOVERNANCE_KEY_METRICS.map((metric) => (
            <GlassContainer
              key={metric.label}
              className="p-5 border border-black/10 dark:border-white/10 text-center sm:text-left space-y-1.5"
            >
              <div className="text-2xl sm:text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-[#2563eb] to-[#00f0ff] dark:from-[#b52bff] dark:to-[#00f0ff]">
                {metric.value}
              </div>
              <div className="text-sm font-bold text-foreground">
                {metric.label}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {metric.detail}
              </p>
            </GlassContainer>
          ))}
        </motion.div>
      </section>

      {/* 2. Workplace Shadow AI & Governance Gaps */}
      <section id="shadow-ai" className="scroll-mt-24 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border border-black/10 dark:border-white/10 text-xs font-semibold text-[#2563eb] dark:text-[#00f0ff]">
            <EyeOff className="w-3.5 h-3.5" /> Workplace Risk Reality
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">
            The Shadow AI Exposure Gap
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Employees adopt AI for productivity long before IT provisions safe tools—putting intellectual property, customer data, and regulatory compliance directly at risk.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SHADOW_AI_FINDINGS.map((finding) => (
            <GlassContainer
              key={finding.id}
              className="p-6 sm:p-7 border border-black/10 dark:border-white/10 flex flex-col gap-3.5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-2xl sm:text-3xl font-black text-[#2563eb] dark:text-[#00f0ff]">
                  {finding.stat}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-red-500/10 dark:bg-rose-500/20 text-red-600 dark:text-rose-400 border border-red-500/20">
                  Shadow AI Risk
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold">{finding.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {finding.summary}
              </p>
              <div className="mt-auto pt-3 border-t border-black/10 dark:border-white/10 flex items-start gap-2 text-xs">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-foreground">Recommended Control:</strong>{" "}
                  {finding.control}
                </span>
              </div>
            </GlassContainer>
          ))}
        </div>

        {/* Enablement over Prohibition Callout */}
        <GlassContainer className="p-6 sm:p-7 border border-blue-500/20 dark:border-[#00f0ff]/25 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-cyan-500/5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            <div className="space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-[#2563eb] dark:text-[#00f0ff]">
                Strategic Principle
              </div>
              <h3 className="text-lg font-bold">
                Governed Enablement Beats Outright Bans
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Blanket prohibitions drive nearly half of staff onto hidden personal accounts. Resilient organisations replace bans with safe, monitored pathways.
              </p>
            </div>
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  step: "01. Sanction",
                  text: "Deploy enterprise tenant-isolated AI tiers with zero training on company data.",
                },
                {
                  step: "02. Discover",
                  text: "Use AI-aware CASB/SSPM controls to audit browser extensions, IDE plugins, and APIs.",
                },
                {
                  step: "03. Verify",
                  text: "Continuously test web apps, headers, and privacy notices rather than trusting static policies.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="p-4 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 space-y-1.5"
                >
                  <div className="text-xs font-bold text-[#2563eb] dark:text-[#00f0ff]">
                    {item.step}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </GlassContainer>
      </section>

      {/* 3. EU AI Act & UK Regulatory Landscape */}
      <section id="regulations" className="scroll-mt-24 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border border-black/10 dark:border-white/10 text-xs font-semibold text-[#2563eb] dark:text-[#00f0ff]">
              <Globe2 className="w-3.5 h-3.5" /> Regulatory Landscape
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">
              EU AI Act Enforcement &amp; UK Governance
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Compare the European Union&apos;s statutory, penalty-backed AI Act (including Regulation (EU) 2026/1744 adjustments) with the UK&apos;s sector-led NCSC, AISI, and ICO framework.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: "both" as const, label: "Compare EU & UK" },
              { id: "eu" as const, label: "EU AI Act (2025–2028)" },
              { id: "uk" as const, label: "UK Governance (NCSC & ICO)" },
            ].map((tab) => {
              const active = regTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRegTab(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                    active
                      ? "bg-[#2563eb] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] text-white border-transparent shadow-md"
                      : "glass border-black/10 dark:border-white/10 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {(regTab === "both" || regTab === "eu") && (
          <div className="space-y-6">
            <GlassContainer className="p-6 sm:p-7 border border-black/10 dark:border-white/10 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-xl font-bold">
                    EU AI Act Enforcement Timeline (2025–2028)
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Regulation (EU) 2024/1689 &amp; Digital Omnibus on AI (Regulation (EU) 2026/1744)
                  </p>
                </div>
                <span className="self-start sm:self-auto text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                  Aug 2026 Powers Active
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5">
                {EU_AI_ACT_TIMELINE.map((m) => {
                  const isActiveMilestone = m.status === "Active Enforcement";
                  return (
                    <div
                      key={m.date}
                      className={`p-4 rounded-xl border flex flex-col gap-2 ${
                        isActiveMilestone
                          ? "bg-blue-500/10 dark:bg-[#00f0ff]/10 border-[#2563eb]/40 dark:border-[#00f0ff]/40"
                          : "bg-black/[0.03] dark:bg-white/[0.03] border-black/10 dark:border-white/10"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono font-bold text-[#2563eb] dark:text-[#00f0ff]">
                          {m.date}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            m.status === "Active Enforcement"
                              ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300"
                              : m.status === "In Force"
                              ? "bg-blue-500/15 text-[#2563eb] dark:text-[#00f0ff]"
                              : "bg-black/10 dark:bg-white/10 text-muted-foreground"
                          }`}
                        >
                          {m.status}
                        </span>
                      </div>
                      <h4 className="font-bold text-sm leading-snug">{m.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {m.summary}
                      </p>
                    </div>
                  );
                })}
              </div>
            </GlassContainer>

            {/* Article 99 Penalty Tiers */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {EU_AI_ACT_PENALTIES.map((p) => (
                <GlassContainer
                  key={p.tier}
                  className="p-6 border border-black/10 dark:border-white/10 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-500/10 dark:bg-rose-500/20 text-red-600 dark:text-rose-400 border border-red-500/20">
                      Article 99 • {p.tier}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      {p.turnoverCap}
                    </span>
                  </div>
                  <div className="text-2xl font-black text-foreground">
                    Up to {p.maxFine}
                  </div>
                  <div className="text-sm font-semibold text-[#2563eb] dark:text-[#00f0ff]">
                    {p.scope}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {p.examples}
                  </p>
                </GlassContainer>
              ))}
            </div>
          </div>
        )}

        {(regTab === "both" || regTab === "uk") && (
          <GlassContainer className="p-6 sm:p-7 border border-black/10 dark:border-white/10 space-y-5">
            <div>
              <h3 className="text-xl font-bold">
                United Kingdom AI Governance &amp; Security Pillars
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Decentralised, sector-specific oversight anchored by NCSC technical guidance, AISI frontier testing, and ICO UK GDPR enforcement.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {UK_GOVERNANCE_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="p-5 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/10 dark:border-white/10 flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563eb] dark:text-[#00f0ff]">
                      {pillar.institution}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/10 dark:bg-purple-500/20 text-[#2563eb] dark:text-[#00f0ff] border border-blue-500/20">
                      {pillar.badge}
                    </span>
                  </div>
                  <h4 className="font-bold text-base">{pillar.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {pillar.summary}
                  </p>
                  <ul className="space-y-1.5 pt-2 border-t border-black/10 dark:border-white/10 mt-auto">
                    {pillar.keyControls.map((ctrl) => (
                      <li key={ctrl} className="flex items-start gap-2 text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2563eb] dark:text-[#00f0ff] shrink-0 mt-0.5" />
                        <span>{ctrl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </GlassContainer>
        )}
      </section>

      {/* 4. 2026 Technical Threat Landscape: OWASP LLM & Agentic AI */}
      <section id="threats" className="scroll-mt-24 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border border-black/10 dark:border-white/10 text-xs font-semibold text-[#2563eb] dark:text-[#00f0ff]">
              <AlertTriangle className="w-3.5 h-3.5" /> Technical Threat Matrix
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">
              OWASP LLM (2026) &amp; Agentic AI Threat Vectors
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Modern applications move beyond single-turn chat into autonomous tool-calling agents—requiring both application-level LLM defences and strict agentic containment.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setThreatTab("llm")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                threatTab === "llm"
                  ? "bg-[#2563eb] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] text-white border-transparent shadow-md"
                  : "glass border-black/10 dark:border-white/10 text-muted-foreground hover:text-foreground"
              }`}
            >
              OWASP LLM Top 10 (10)
            </button>
            <button
              type="button"
              onClick={() => setThreatTab("agentic")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                threatTab === "agentic"
                  ? "bg-[#2563eb] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] text-white border-transparent shadow-md"
                  : "glass border-black/10 dark:border-white/10 text-muted-foreground hover:text-foreground"
              }`}
            >
              OWASP Agentic Threats (8)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeThreats.map((item) => (
            <GlassContainer
              key={item.code}
              className="p-5 sm:p-6 border border-black/10 dark:border-white/10 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-md bg-[#2563eb]/10 dark:bg-[#00f0ff]/15 text-[#2563eb] dark:text-[#00f0ff]">
                  {item.code}
                </span>
                <span
                  className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                    item.severity === "Critical"
                      ? "bg-red-500/10 dark:bg-rose-500/20 text-red-600 dark:text-rose-400 border-red-500/20"
                      : "bg-amber-500/10 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/20"
                  }`}
                >
                  {item.severity}
                </span>
              </div>
              <h3 className="font-bold text-base sm:text-lg">{item.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Risk:</strong> {item.risk}
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed pt-2 border-t border-black/10 dark:border-white/10 mt-auto">
                <strong className="text-emerald-700 dark:text-emerald-400">
                  Mitigation:
                </strong>{" "}
                {item.mitigation}
              </p>
            </GlassContainer>
          ))}
        </div>
      </section>

      {/* 5. Governance Frameworks: NIST AI RMF & ISO/IEC 42001 */}
      <section id="frameworks" className="scroll-mt-24 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border border-black/10 dark:border-white/10 text-xs font-semibold text-[#2563eb] dark:text-[#00f0ff]">
            <Layers className="w-3.5 h-3.5" /> Institutional Assurance
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">
            NIST AI RMF &amp; ISO/IEC 42001 Together
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Pair NIST&apos;s technical risk lifecycle with ISO/IEC 42001&apos;s certifiable Artificial Intelligence Management System (AIMS) to prove compliance cleanly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GOVERNANCE_FRAMEWORKS.map((fw) => (
            <GlassContainer
              key={fw.id}
              className="p-7 border border-black/10 dark:border-white/10 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-bold">{fw.name}</h3>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-500/10 dark:bg-purple-500/20 text-[#2563eb] dark:text-[#00f0ff] border border-blue-500/20">
                  {fw.nature}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {fw.roleInStack}
              </p>
              <ul className="space-y-2 pt-3 border-t border-black/10 dark:border-white/10 mt-auto">
                {fw.pillars.map((pillar) => (
                  <li key={pillar} className="flex items-start gap-2 text-xs sm:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#2563eb] dark:text-[#00f0ff] shrink-0 mt-0.5" />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </GlassContainer>
          ))}
        </div>
      </section>

      {/* 6. Security & Compliance Reflection: Cankal Software Diagnostic Suite */}
      <section id="compliance-tools" className="scroll-mt-24 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border border-black/10 dark:border-white/10 text-xs font-semibold text-[#2563eb] dark:text-[#00f0ff]">
            <Cpu className="w-3.5 h-3.5" /> Security Compliance Reflection
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">
            How Cankal Software&apos;s Tools Verify AI &amp; Web Compliance
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Every regulatory duty in this report maps to measurable technical checks you can run today across our free security, privacy, and AI readiness diagnostic suite.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {COMPLIANCE_TOOL_MATRIX.map((tool) => {
            const Icon = toolIcons[tool.href] ?? ShieldCheck;
            return (
              <GlassContainer
                key={tool.href}
                className="p-6 border border-black/10 dark:border-white/10 hover:border-[#2563eb]/40 dark:hover:border-[#00f0ff]/40 transition-all flex flex-col gap-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 dark:bg-white/5 flex items-center justify-center text-[#2563eb] dark:text-[#00f0ff]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-500/10 dark:bg-purple-500/20 text-[#2563eb] dark:text-[#00f0ff] border border-blue-500/20">
                    {tool.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold">{tool.name}</h3>

                <div className="flex flex-wrap gap-1.5">
                  {tool.frameworks.map((fw) => (
                    <span
                      key={fw}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded bg-black/[0.04] dark:bg-white/[0.06] border border-black/10 dark:border-white/10 text-foreground/85"
                    >
                      {fw}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed flex-grow">
                  {tool.whatItVerifies}
                </p>

                <Link
                  href={tool.href}
                  onClick={() =>
                    trackEvent({
                      eventName: "cta_click",
                      toolName: "ai-governance",
                      elementId: `aigov_tool_${tool.href.replace(/^\//, "").replace(/[^a-z0-9]+/gi, "_")}`,
                      elementLabel: tool.name,
                    })
                  }
                  className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold text-[#2563eb] dark:text-[#00f0ff] hover:underline"
                >
                  {tool.ctaLabel} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </GlassContainer>
            );
          })}
        </div>
      </section>

      {/* 7. Interactive AI Governance Readiness Self-Check */}
      <section id="readiness-check" className="scroll-mt-24 space-y-6">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border border-black/10 dark:border-white/10 text-xs font-semibold text-[#2563eb] dark:text-[#00f0ff]">
            <Lock className="w-3.5 h-3.5" /> Interactive Self-Assessment
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">
            2026 AI Governance &amp; Security Readiness Check
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Tick the controls already active inside your organisation to benchmark your compliance posture across Shadow AI, EU AI Act, UK GDPR, and OWASP AI security.
          </p>
        </div>

        <GlassContainer className="p-6 sm:p-8 border border-black/10 dark:border-white/15 space-y-6">
          {/* Score Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-black/10 dark:border-white/10">
            <div className="space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Current Readiness Posture ({completedCount} of {READINESS_CHECKLIST.length} controls)
              </div>
              <div className={`text-xl sm:text-2xl font-extrabold ${maturityProfile.color}`}>
                {readinessScore}% — {maturityProfile.label}
              </div>
              <p className="text-xs text-muted-foreground max-w-2xl">
                {maturityProfile.summary}
              </p>
            </div>
            <Link
              href={`/contact?topic=ai-governance&score=${readinessScore}`}
              onClick={() =>
                trackEvent({
                  eventName: "cta_click",
                  toolName: "ai-governance",
                  elementId: "aigov_request_review_cta",
                  elementLabel: "Request Governance Review",
                })
              }
              className="px-6 py-3 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] text-white text-xs font-semibold transition-all shadow-md inline-flex items-center justify-center gap-2 shrink-0"
            >
              Request Governance Review <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="w-full h-2.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${maturityProfile.barColor}`}
              style={{ width: `${readinessScore}%` }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {READINESS_CHECKLIST.map((item) => {
              const checked = Boolean(checkedIds[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleCheck(item.id)}
                  aria-pressed={checked}
                  className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                    checked
                      ? "bg-emerald-500/10 border-emerald-500/35"
                      : "bg-black/[0.02] dark:bg-white/[0.03] border-black/10 dark:border-white/10 hover:border-[#2563eb]/40 dark:hover:border-[#00f0ff]/40"
                  }`}
                >
                  {checked ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-500/10 dark:bg-white/10 text-[#2563eb] dark:text-[#00f0ff]">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-mono text-muted-foreground">
                        {item.reference}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-foreground leading-snug">
                      {item.control}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </GlassContainer>
      </section>

      {/* 8. Consultancy CTA */}
      <section>
        <GlassContainer className="p-8 md:p-12 border border-blue-500/20 dark:border-[#b52bff]/35 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 dark:bg-purple-500/20 text-[#2563eb] dark:text-[#00f0ff] text-xs font-bold uppercase tracking-wider">
            <Scale className="w-3.5 h-3.5" /> UK &amp; EU AI Governance Advisory
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold max-w-3xl mx-auto tracking-tight">
            Ready to Harden &amp; Govern Your AI Adoption?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Partner with Cankal Software to establish safe enterprise AI workspaces, EU AI Act &amp; UK GDPR compliance baselines, OWASP LLM/Agentic guardrails, and continuous security testing.
          </p>
          <div className="flex flex-col sm:flex-row gap-3.5 justify-center pt-2">
            <Link
              href={`/contact?topic=ai-governance&score=${readinessScore}`}
              onClick={() =>
                trackEvent({
                  eventName: "cta_click",
                  toolName: "ai-governance",
                  elementId: "aigov_book_audit_cta",
                  elementLabel: "Book an AI Governance Audit",
                })
              }
              className="px-7 py-3.5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] text-white font-semibold text-sm transition-all shadow-lg flex items-center justify-center gap-2"
            >
              Book an AI Governance Audit <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/book"
              className="px-7 py-3.5 rounded-xl glass glass-hover font-semibold text-sm transition-all flex items-center justify-center gap-2 border border-black/10 dark:border-white/15"
            >
              Read The AI-Augmented SDLC Book
            </Link>
          </div>
        </GlassContainer>
      </section>
    </div>
  );
}
