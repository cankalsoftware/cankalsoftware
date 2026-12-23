"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Clock,
  Globe2,
  Cpu,
  Network,
  ShieldCheck,
  Server,
  Home,
  Building2,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Layers,
} from "lucide-react";
import { GlassContainer } from "@/components/UIComponents";
import {
  PRICE_GUIDE_META,
  HOURLY_B2C_RATES,
  HOURLY_B2B_RATES,
  PREPAID_HOUR_PACKS,
  WEB_PACKAGES,
  AI_PACKAGES,
  NETWORK_PACKAGES,
  MANAGED_RETAINERS,
  CLOUD_HOSTING_PLANS,
} from "@/data/priceGuide";
import { trackEvent } from "@/lib/analytics";

type AudienceFilter = "all" | "b2c" | "b2b";

export interface PriceGuideSectionProps {
  embedded?: boolean;
  onSelectService?: (serviceName: string, rate: string) => void;
}

const FILTER_OPTIONS: { id: AudienceFilter; label: string }[] = [
  { id: "all", label: "All Services (B2C & B2B)" },
  { id: "b2c", label: "Personal & Home (B2C)" },
  { id: "b2b", label: "Business & SME (B2B)" },
];

export function PriceGuideSection({
  embedded = false,
  onSelectService,
}: PriceGuideSectionProps) {
  const [audience, setAudience] = useState<AudienceFilter>("all");

  const showB2C = audience === "all" || audience === "b2c";
  const showB2B = audience === "all" || audience === "b2b";

  const renderEnquireAction = (
    serviceName: string,
    rate: string,
    compact = false
  ) => {
    const baseClasses = compact
      ? "inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-all border border-[#2563eb]/30 dark:border-[#00f0ff]/30 bg-[#2563eb]/10 dark:bg-[#00f0ff]/10 text-[#1e3a8a] dark:text-[#00f0ff] hover:bg-[#2563eb] hover:text-white dark:hover:bg-[#00f0ff] dark:hover:text-[#030014] cursor-pointer"
      : "inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all border border-[#2563eb]/30 dark:border-[#00f0ff]/30 bg-[#2563eb]/10 dark:bg-[#00f0ff]/10 text-[#1e3a8a] dark:text-[#00f0ff] hover:bg-[#2563eb] hover:text-white dark:hover:bg-[#00f0ff] dark:hover:text-[#030014] cursor-pointer";

    const slug = serviceName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_|_$/g, "")
      .slice(0, 48);

    const handleEnquireClick = () => {
      trackEvent({
        eventName: "cta_click",
        toolName: "price-guide",
        elementId: `price_enquire_${slug}`,
        elementLabel: serviceName.slice(0, 80),
      });
    };

    if (onSelectService) {
      return (
        <button
          type="button"
          onClick={() => {
            handleEnquireClick();
            onSelectService(serviceName, rate);
          }}
          className={baseClasses}
        >
          Enquire <ArrowRight className="w-3.5 h-3.5" />
        </button>
      );
    }

    const href = `/contact?service=${encodeURIComponent(
      serviceName
    )}&price=${encodeURIComponent(rate)}#contact-form`;

    return (
      <Link href={href} onClick={handleEnquireClick} className={baseClasses}>
        Enquire <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    );
  };

  return (
    <div className="space-y-12">
      {/* Header Block */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#2563eb] dark:text-[#00f0ff]">
          <span>Cankal Software &amp; IT Consultancy — Price Guide</span>
        </div>

        {embedded ? (
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            {PRICE_GUIDE_META.title.split(" & ")[0]} &amp;{" "}
            <span className="text-[#2563eb] dark:text-[#b52bff]">
              {PRICE_GUIDE_META.title.split(" & ")[1]}
            </span>
          </h2>
        ) : (
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            {PRICE_GUIDE_META.title.split(" & ")[0]} &amp;{" "}
            <span className="text-[#2563eb] dark:text-[#b52bff]">
              {PRICE_GUIDE_META.title.split(" & ")[1]}
            </span>
          </h1>
        )}

        <p className="text-base md:text-lg text-foreground/75 max-w-3xl mx-auto">
          {PRICE_GUIDE_META.subtitle}
        </p>

        {/* VAT & Regional Coverage Banner */}
        <div className="max-w-4xl mx-auto mt-6 rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-5 py-3.5 text-sm text-foreground/85 flex flex-col sm:flex-row items-center justify-center gap-2.5 text-center sm:text-left">
          <MapPin className="w-4 h-4 shrink-0 text-[#2563eb] dark:text-[#00f0ff]" />
          <p className="italic">{PRICE_GUIDE_META.vatNotice}</p>
        </div>

        {embedded && (
          <div className="pt-1">
            <Link
              href="/price-guide"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563eb] dark:text-[#00f0ff] hover:underline"
            >
              Open standalone Price Guide <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>

      {/* Audience Filter Tabs & Section Quick-Jumps */}
      <div className="flex flex-col items-center gap-4">
        <div
          role="tablist"
          aria-label="Filter pricing by customer type"
          className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 p-1.5"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = audience === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setAudience(option.id);
                  trackEvent({
                    eventName: "tab_switch",
                    toolName: "price-guide",
                    elementId: `price_filter_${option.id}`,
                    elementLabel: option.label,
                  });
                }}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all cursor-pointer inline-flex items-center gap-2 ${
                  isActive
                    ? "bg-[#2563eb] text-white shadow-md shadow-blue-500/20 dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] dark:text-white"
                    : "text-foreground/75 hover:text-foreground hover:bg-black/5 dark:hover:bg-white/10"
                }`}
              >
                {option.id === "all" && <Layers className="w-4 h-4" />}
                {option.id === "b2c" && <Home className="w-4 h-4" />}
                {option.id === "b2b" && <Building2 className="w-4 h-4" />}
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>

        <nav
          aria-label="Price Guide sections"
          className="flex flex-wrap justify-center gap-2 text-xs font-medium"
        >
          <a
            href="#hourly-rates"
            onClick={() => trackEvent({ eventName: "button_click", toolName: "price-guide", elementId: "price_jump_hourly", elementLabel: "Jump: Hourly Rates" })}
            className="rounded-full border border-black/10 dark:border-white/10 px-3.5 py-1.5 text-foreground/75 hover:border-[#2563eb]/40 dark:hover:border-[#00f0ff]/40 hover:text-[#2563eb] dark:hover:text-[#00f0ff] transition-colors"
          >
            1. Hourly Rates
          </a>
          {showB2B && (
            <>
              <a
                href="#project-packages"
                onClick={() => trackEvent({ eventName: "button_click", toolName: "price-guide", elementId: "price_jump_packages", elementLabel: "Jump: Fixed-Price Packages" })}
                className="rounded-full border border-black/10 dark:border-white/10 px-3.5 py-1.5 text-foreground/75 hover:border-[#2563eb]/40 dark:hover:border-[#00f0ff]/40 hover:text-[#2563eb] dark:hover:text-[#00f0ff] transition-colors"
              >
                2. Fixed-Price Packages
              </a>
              <a
                href="#retainers-cloud"
                onClick={() => trackEvent({ eventName: "button_click", toolName: "price-guide", elementId: "price_jump_retainers", elementLabel: "Jump: Retainers & Cloud" })}
                className="rounded-full border border-black/10 dark:border-white/10 px-3.5 py-1.5 text-foreground/75 hover:border-[#2563eb]/40 dark:hover:border-[#00f0ff]/40 hover:text-[#2563eb] dark:hover:text-[#00f0ff] transition-colors"
              >
                3. Retainers &amp; Cloud
              </a>
            </>
          )}
        </nav>
      </div>

      {/* Section 1: Hourly Support & Consulting Rates */}
      <section id="hourly-rates" className="space-y-8 scroll-mt-24">
        <div className="border-b border-black/10 dark:border-white/10 pb-4 flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-500/10 text-[#2563eb] dark:text-[#00f0ff]">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-2xl font-bold">
              1. Hourly Support &amp; Consulting Rates
            </h3>
            <p className="text-sm text-foreground/70">
              Clear, transparent standard rates for one-off support, coaching, and specialist engineering.
            </p>
          </div>
        </div>

        {/* 1A: Personal, Home Office & Sole Trader (B2C) */}
        {showB2C && (
          <GlassContainer className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563eb] dark:text-[#00f0ff] mb-1">
                  <Home className="w-3.5 h-3.5" /> B2C Rates
                </div>
                <h4 className="text-xl font-bold">
                  A. Personal, Home Office &amp; Sole Trader (B2C)
                </h4>
                <p className="text-sm text-foreground/70 italic">
                  Ideal for residents, hybrid workers, and solo professionals.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-black/5 dark:bg-white/5 border-b border-black/10 dark:border-white/10 text-xs uppercase tracking-wider text-foreground/70">
                    <th className="py-3.5 px-4 font-semibold min-w-[200px]">
                      Service Tier
                    </th>
                    <th className="py-3.5 px-4 font-semibold whitespace-nowrap min-w-[120px]">
                      Standard Rate
                    </th>
                    <th className="py-3.5 px-4 font-semibold min-w-[260px]">
                      Scope &amp; Notes
                    </th>
                    <th className="py-3.5 px-4 font-semibold text-right whitespace-nowrap">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10 dark:divide-white/10">
                  {HOURLY_B2C_RATES.map((item) => (
                    <tr
                      key={item.id}
                      className={`transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.03] ${
                        item.highlight
                          ? "bg-[#2563eb]/[0.04] dark:bg-[#00f0ff]/[0.04]"
                          : ""
                      }`}
                    >
                      <td className="py-4 px-4 font-semibold align-top">
                        {item.tier}
                      </td>
                      <td className="py-4 px-4 font-bold text-[#1e3a8a] dark:text-[#00f0ff] whitespace-nowrap align-top">
                        {item.standardRate}
                      </td>
                      <td className="py-4 px-4 text-foreground/80 align-top">
                        {item.scope}
                      </td>
                      <td className="py-4 px-4 text-right align-top">
                        {renderEnquireAction(item.tier, item.standardRate, true)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassContainer>
        )}

        {/* Helpful B2C note when filtered solely to B2C */}
        {audience === "b2c" && (
          <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-foreground/80">
              Need a website, cloud hosting, or ongoing support as a sole trader? Our fixed-price web packages and hosting plans can also be tailored to solo professionals.
            </p>
            <button
              type="button"
              onClick={() => setAudience("all")}
              className="shrink-0 rounded-xl px-4 py-2 text-sm font-semibold border border-[#2563eb]/30 dark:border-[#00f0ff]/30 bg-[#2563eb]/10 dark:bg-[#00f0ff]/10 text-[#1e3a8a] dark:text-[#00f0ff] hover:bg-[#2563eb] hover:text-white dark:hover:bg-[#00f0ff] dark:hover:text-[#030014] transition-colors cursor-pointer"
            >
              View All Services
            </button>
          </div>
        )}

        {/* 1B: Small & Medium Business Support (B2B) */}
        {showB2B && (
          <GlassContainer className="space-y-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563eb] dark:text-[#b52bff] mb-1">
                <Building2 className="w-3.5 h-3.5" /> B2B Rates
              </div>
              <h4 className="text-xl font-bold">
                B. Small &amp; Medium Business Support (B2B)
              </h4>
              <p className="text-sm text-foreground/70 italic">
                Ideal for local shops, clinics, offices, and growing SMEs.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-black/5 dark:bg-white/5 border-b border-black/10 dark:border-white/10 text-xs uppercase tracking-wider text-foreground/70">
                    <th className="py-3.5 px-4 font-semibold min-w-[200px]">
                      Service Tier
                    </th>
                    <th className="py-3.5 px-4 font-semibold whitespace-nowrap min-w-[120px]">
                      Standard Rate
                    </th>
                    <th className="py-3.5 px-4 font-semibold min-w-[260px]">
                      Scope &amp; Notes
                    </th>
                    <th className="py-3.5 px-4 font-semibold text-right whitespace-nowrap">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10 dark:divide-white/10">
                  {HOURLY_B2B_RATES.map((item) => (
                    <tr
                      key={item.id}
                      className={`transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.03] ${
                        item.highlight
                          ? "bg-[#2563eb]/[0.04] dark:bg-[#00f0ff]/[0.04]"
                          : ""
                      }`}
                    >
                      <td className="py-4 px-4 font-semibold align-top">
                        {item.tier}
                      </td>
                      <td className="py-4 px-4 font-bold text-[#1e3a8a] dark:text-[#00f0ff] whitespace-nowrap align-top">
                        {item.standardRate}
                      </td>
                      <td className="py-4 px-4 text-foreground/80 align-top">
                        {item.scope}
                      </td>
                      <td className="py-4 px-4 text-right align-top">
                        {renderEnquireAction(item.tier, item.standardRate, true)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassContainer>
        )}

        {/* 1C: Prepaid Flexible Hour Packs (No Expiry) */}
        {showB2B && (
          <div className="space-y-4">
            <h4 className="text-xl font-bold">
              C. Prepaid Flexible Hour Packs (No Expiry)
            </h4>
            <div className="grid md:grid-cols-2 gap-6">
              {PREPAID_HOUR_PACKS.map((pack) => (
                <GlassContainer
                  key={pack.id}
                  className="flex flex-col justify-between gap-4 border border-black/10 dark:border-white/10"
                >
                  <div className="space-y-2">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-500/10 text-[#1e3a8a] dark:bg-purple-500/20 dark:text-[#00f0ff]">
                      {pack.audience}
                    </span>
                    <h5 className="text-lg font-bold">{pack.name}</h5>
                    <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
                      <span className="text-3xl font-bold text-[#1e3a8a] dark:text-[#00f0ff]">
                        {pack.price}
                      </span>
                      <span className="text-sm text-foreground/70">
                        ({pack.effectiveRate})
                      </span>
                    </div>
                    <p className="text-sm text-foreground/80 pt-1">
                      {pack.description}
                    </p>
                  </div>
                  <div className="pt-2">
                    {renderEnquireAction(
                      pack.name,
                      `${pack.price} (${pack.effectiveRate})`
                    )}
                  </div>
                </GlassContainer>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Section 2: Fixed-Price Project Packages */}
      {showB2B && (
        <section id="project-packages" className="space-y-8 scroll-mt-24">
          <div className="border-b border-black/10 dark:border-white/10 pb-4 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-500/10 text-[#2563eb] dark:text-[#b52bff]">
              <Globe2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">
                2. Fixed-Price Project Packages (Website Anchor Pricing)
              </h3>
              <p className="text-sm text-foreground/70">
                Scoped, predictable project delivery for web platforms, AI workflow automation, and office networking.
              </p>
            </div>
          </div>

          {/* 2A: Web Engineering, AEO/GEO & Digital Presence */}
          <div className="space-y-4">
            <h4 className="text-xl font-bold flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-[#2563eb] dark:text-[#00f0ff]" />
              A. Web Engineering, AEO/GEO &amp; Digital Presence
            </h4>
            <div className="grid md:grid-cols-3 gap-6">
              {WEB_PACKAGES.map((pkg) => (
                <GlassContainer
                  key={pkg.id}
                  className={`flex flex-col justify-between gap-5 relative ${
                    pkg.featured
                      ? "border-[#2563eb]/50 dark:border-[#00f0ff]/50 shadow-lg shadow-blue-500/10"
                      : "border-black/10 dark:border-white/10"
                  }`}
                >
                  <div className="space-y-3">
                    {pkg.featured && (
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#2563eb] text-white dark:bg-[#00f0ff] dark:text-[#030014]">
                        Most Popular
                      </span>
                    )}
                    <h5 className="text-lg font-bold">{pkg.name}</h5>
                    <div>
                      <p className="text-3xl font-bold text-[#1e3a8a] dark:text-[#00f0ff]">
                        {pkg.startingPrice}
                      </p>
                      <p className="text-xs font-medium text-foreground/70 mt-1">
                        Monthly Care &amp; Hosting:{" "}
                        <span className="font-semibold text-foreground">
                          {pkg.ongoingCare}
                        </span>
                      </p>
                    </div>
                    <p className="text-sm text-foreground/80 leading-relaxed pt-2 border-t border-black/10 dark:border-white/10">
                      {pkg.deliverables}
                    </p>
                  </div>
                  <div className="pt-2">
                    {renderEnquireAction(
                      pkg.name,
                      `${pkg.startingPrice} (${pkg.ongoingCare} care & hosting)`
                    )}
                  </div>
                </GlassContainer>
              ))}
            </div>
          </div>

          {/* 2B: AI Implementation & Process Automation */}
          <div className="space-y-4">
            <h4 className="text-xl font-bold flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[#2563eb] dark:text-[#b52bff]" />
              B. AI Implementation &amp; Process Automation
            </h4>
            <div className="grid md:grid-cols-2 gap-6">
              {AI_PACKAGES.map((pkg) => (
                <GlassContainer
                  key={pkg.id}
                  className="flex flex-col justify-between gap-5 border border-black/10 dark:border-white/10"
                >
                  <div className="space-y-3">
                    <h5 className="text-lg font-bold">{pkg.name}</h5>
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-3xl font-bold text-[#1e3a8a] dark:text-[#00f0ff]">
                        {pkg.startingPrice}
                      </span>
                      <span className="text-sm italic text-foreground/70">
                        ({pkg.priceNote})
                      </span>
                    </div>
                    <p className="text-xs font-medium text-foreground/75 rounded-lg bg-black/5 dark:bg-white/5 px-3 py-2 border border-black/10 dark:border-white/10">
                      Optional Retainer / Credit:{" "}
                      <span className="font-semibold text-foreground">
                        {pkg.optionalRetainer}
                      </span>
                    </p>
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {pkg.deliverables}
                    </p>
                  </div>
                  <div className="pt-2">
                    {renderEnquireAction(
                      pkg.name,
                      `${pkg.startingPrice} (${pkg.priceNote})`
                    )}
                  </div>
                </GlassContainer>
              ))}
            </div>
          </div>

          {/* 2C: Office Network & Hardware Deployments */}
          <div className="space-y-4">
            <h4 className="text-xl font-bold flex items-center gap-2">
              <Network className="w-5 h-5 text-[#2563eb] dark:text-[#00f0ff]" />
              C. Office Network &amp; Hardware Deployments
            </h4>
            {NETWORK_PACKAGES.map((pkg) => (
              <GlassContainer
                key={pkg.id}
                className="flex flex-col md:flex-row md:items-center justify-between gap-6 border border-black/10 dark:border-white/10"
              >
                <div className="space-y-2 max-w-3xl">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h5 className="text-lg font-bold">{pkg.name}</h5>
                    <span className="text-2xl font-bold text-[#1e3a8a] dark:text-[#00f0ff]">
                      {pkg.startingPrice}
                    </span>
                    <span className="text-sm italic text-foreground/70">
                      ({pkg.priceNote})
                    </span>
                  </div>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {pkg.deliverables}
                  </p>
                </div>
                <div className="shrink-0 md:min-w-[160px]">
                  {renderEnquireAction(
                    pkg.name,
                    `${pkg.startingPrice} (${pkg.priceNote})`
                  )}
                </div>
              </GlassContainer>
            ))}
          </div>
        </section>
      )}

      {/* Section 3: Ongoing Managed Retainers & Cloud Infrastructure */}
      {showB2B && (
        <section id="retainers-cloud" className="space-y-8 scroll-mt-24">
          <div className="border-b border-black/10 dark:border-white/10 pb-4 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-700 dark:text-[#00f0ff]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">
                3. Ongoing Managed Retainers &amp; Cloud Infrastructure
              </h3>
              <p className="text-sm text-foreground/70">
                Predictable monthly IT care, fractional AI engineering, and resilient managed cloud hosting.
              </p>
            </div>
          </div>

          {/* 3A: Managed IT & AI Retainers */}
          <div className="space-y-4">
            <h4 className="text-xl font-bold flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#2563eb] dark:text-[#00f0ff]" />
              A. Managed IT &amp; AI Retainers
            </h4>
            <div className="grid md:grid-cols-3 gap-6">
              {MANAGED_RETAINERS.map((retainer) => (
                <GlassContainer
                  key={retainer.id}
                  className="flex flex-col justify-between gap-5 border border-black/10 dark:border-white/10"
                >
                  <div className="space-y-3">
                    <h5 className="text-lg font-bold">{retainer.name}</h5>
                    <div>
                      <p className="text-2xl font-bold text-[#1e3a8a] dark:text-[#00f0ff]">
                        {retainer.price}
                      </p>
                      {retainer.priceNote && (
                        <p className="text-xs italic text-foreground/70 mt-1">
                          {retainer.priceNote}
                        </p>
                      )}
                    </div>
                    <ul className="space-y-2 pt-2 border-t border-black/10 dark:border-white/10 text-sm text-foreground/80">
                      {retainer.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#2563eb] dark:text-[#00f0ff]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-2">
                    {renderEnquireAction(retainer.name, retainer.price)}
                  </div>
                </GlassContainer>
              ))}
            </div>
          </div>

          {/* 3B: Managed Cloud Hosting & Private VPS */}
          <div className="space-y-4">
            <h4 className="text-xl font-bold flex items-center gap-2">
              <Server className="w-5 h-5 text-[#2563eb] dark:text-[#b52bff]" />
              B. Managed Cloud Hosting &amp; Private VPS (White-Label Infrastructure)
            </h4>
            <div className="grid md:grid-cols-2 gap-6">
              {CLOUD_HOSTING_PLANS.map((plan) => (
                <GlassContainer
                  key={plan.id}
                  className="flex flex-col justify-between gap-5 border border-black/10 dark:border-white/10"
                >
                  <div className="space-y-3">
                    <h5 className="text-lg font-bold">{plan.name}</h5>
                    <p className="text-2xl font-bold text-[#1e3a8a] dark:text-[#00f0ff]">
                      {plan.price}
                    </p>
                    <p className="text-sm text-foreground/80">
                      {plan.description}
                    </p>
                    <ul className="space-y-1.5 pt-2 border-t border-black/10 dark:border-white/10 text-sm text-foreground/80">
                      {plan.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#2563eb] dark:text-[#00f0ff]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-2">
                    {renderEnquireAction(plan.name, plan.price)}
                  </div>
                </GlassContainer>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Standalone Bottom CTA */}
      {!embedded && (
        <GlassContainer className="text-center space-y-4 py-10 px-6 border border-[#2563eb]/20 dark:border-[#00f0ff]/20">
          <h3 className="text-2xl md:text-3xl font-bold">
            Need a Tailored Quote or Scope Review?
          </h3>
          <p className="text-sm md:text-base text-foreground/75 max-w-2xl mx-auto">
            Whether you are looking for home tech support in Milngavie &amp; Bearsden (G61/G62) or an end-to-end AI and web engineering partner for your business, get in touch for a clear, no-obligation proposal.
          </p>
          <div className="pt-2">
            <Link
              href="/contact#contact-form"
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] dark:hover:opacity-90 shadow-lg shadow-blue-500/20 transition-all"
            >
              Contact &amp; Request a Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </GlassContainer>
      )}
    </div>
  );
}
