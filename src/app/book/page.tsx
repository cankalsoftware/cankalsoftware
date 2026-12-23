"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { GlassContainer } from "@/components/UIComponents";
import { BOOK_METADATA, TOC_SECTIONS } from "@/data/bookBlueprint";
import {
  BookOpen,
  ArrowRight,
  Sparkles,
  Users,
  CheckCircle2,
  Search,
  ChevronDown,
  ExternalLink,
  RotateCcw,
  KeyRound,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const BOOK_HIGHLIGHTS = [
  {
    title: "All 12 Unified SDLC Stages",
    desc: "From Vision and Specification-Driven Discovery to Architecture, Testing, Security, DevOps, and Retirement.",
  },
  {
    title: "The ACT + Contrast Method",
    desc: "Compare Classical, AI-Augmented, and Agentic workflows side by side.",
  },
  {
    title: "Hands-On AI Workflows",
    desc: "Practical guidance in Google Antigravity and vetted third-party agent modules, with portable patterns for Cursor, Claude Code, Codex, and VS Code.",
  },
  {
    title: "Two Live Case Studies",
    desc: "Build alongside the WalnutIQ mobile app and the pinarlik.com web platform.",
  },
  {
    title: "Production Governance",
    desc: "Human-in-the-loop quality gates, security controls, and UK GDPR and IP compliance.",
  },
];

export default function BookPage() {
  const [coverSide, setCoverSide] = useState<"front" | "back">("front");
  const [selectedSection, setSelectedSection] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    "front-matter": true,
    "part-1": false,
    "part-2": true,
    "part-3": false,
    "part-4": false,
    "part-5": false,
    appendices: false,
  });

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredToc = useMemo(() => {
    return TOC_SECTIONS.filter(
      (sec) => selectedSection === "all" || sec.id === selectedSection
    )
      .map((sec) => {
        if (!normalizedQuery) return sec;
        const matchingItems = sec.items.filter((item) => {
          const haystack = [
            item.number,
            item.stage ?? "",
            item.title,
            ...item.bullets,
          ]
            .join(" ")
            .toLowerCase();
          return haystack.includes(normalizedQuery);
        });
        return { ...sec, items: matchingItems };
      })
      .filter((sec) => sec.items.length > 0);
  }, [selectedSection, normalizedQuery]);

  const isAllExpanded = useMemo(
    () => TOC_SECTIONS.every((s) => expandedSections[s.id]),
    [expandedSections]
  );

  const toggleSection = (id: string) => {
    setExpandedSections((prev) => {
      const nextOpen = !prev[id];
      if (nextOpen) {
        trackEvent({
          eventName: "book_action",
          toolName: "book",
          elementId: `book_toc_open_${id}`,
          elementLabel: `Open TOC: ${id}`,
        });
      }
      return { ...prev, [id]: nextOpen };
    });
  };

  const toggleAllSections = () => {
    const nextState = !isAllExpanded;
    const updated: Record<string, boolean> = {};
    for (const sec of TOC_SECTIONS) {
      updated[sec.id] = nextState;
    }
    setExpandedSections(updated);
  };

  return (
    <div className="pt-4 pb-16 md:pt-6 md:pb-20 flex flex-col gap-20">
      {/* 1. Book Introduction & Cover Showcase */}
      <section className="pt-2 sm:pt-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Left Column: Introduction */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 px-4 py-2 rounded-full glass border border-[#2563eb]/30 dark:border-[#b52bff]/30 text-xs sm:text-sm font-semibold">
              <Sparkles className="w-4 h-4 text-[#2563eb] dark:text-[#00f0ff]" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#2563eb] to-[#1e3a8a] dark:from-[#b52bff] dark:to-[#00f0ff]">
                25+ Years of Real-World SDLC Experience &amp; AI Implementation
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.1]">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-gray-800 to-[#2563eb] dark:from-white dark:via-slate-100 dark:to-[#00f0ff]">
                {BOOK_METADATA.shortTitle}:
              </span>{" "}
              <span className="block mt-2 text-2xl sm:text-3xl xl:text-4xl font-bold text-slate-700 dark:text-slate-200">
                From Classical Foundations to Agentic Software Delivery
              </span>
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                By{" "}
                <a
                  href={BOOK_METADATA.authorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2563eb] dark:text-[#00f0ff] hover:underline inline-flex items-center gap-1"
                >
                  {BOOK_METADATA.author} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </span>
            </div>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
              Artificial intelligence can generate code in seconds, but speed without structure only multiplies technical debt. Built on over 25 years of real-world software delivery, this practical guide shows both new and experienced developers how to harness AI whilst preserving classical SDLC rigour and coding standards to build better, faster, and stronger applications.
            </p>

            {/* Inside This Book */}
            <div className="p-5 sm:p-6 rounded-2xl glass border border-black/10 dark:border-white/10 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#2563eb] dark:text-[#00f0ff]">
                Inside This Book, You Will Master
              </h2>
              <ul className="space-y-2.5">
                {BOOK_HIGHLIGHTS.map((item) => (
                  <li key={item.title} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#2563eb] dark:text-[#00f0ff] shrink-0 mt-0.5" />
                    <span className="text-muted-foreground leading-relaxed">
                      <strong className="text-foreground">{item.title}:</strong>{" "}
                      {item.desc}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5">
              <a
                href="#toc"
                className="px-7 py-3.5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] dark:hover:opacity-90 text-white font-semibold transition-all shadow-[0_0_20px_rgba(37,99,235,0.35)] dark:shadow-[0_0_20px_rgba(0,240,255,0.35)] flex items-center justify-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                Explore Table of Contents
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/contact?topic=book"
                onClick={() => trackEvent({ eventName: "book_action", toolName: "book", elementId: "book_early_access_hero", elementLabel: "Early Access & Updates" })}
                className="px-7 py-3.5 rounded-xl glass glass-hover font-semibold transition-all flex items-center justify-center gap-2 border border-black/10 dark:border-white/15"
              >
                Register for Early Access &amp; Updates
              </Link>
            </div>
          </div>

          {/* Right Column: Front & Back Book Cover Showcase */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[370px] space-y-4">
              {/* Ambient Glow Behind Book */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-3xl bg-gradient-to-tr from-[#2563eb]/25 via-[#b52bff]/20 to-[#00f0ff]/25 blur-2xl opacity-75 pointer-events-none"
              />

              {/* Interactive Front/Back Cover Frame */}
              <button
                type="button"
                onClick={() =>
                  setCoverSide((prev) => {
                    const next = prev === "front" ? "back" : "front";
                    trackEvent({ eventName: "book_action", toolName: "book", elementId: `book_cover_${next}`, elementLabel: `Cover: ${next}` });
                    return next;
                  })
                }
                aria-label={`Viewing ${coverSide} cover. Click to switch to ${
                  coverSide === "front" ? "back" : "front"
                } cover.`}
                className="relative block w-full aspect-[686/1024] rounded-2xl overflow-hidden shadow-2xl border border-black/15 dark:border-white/20 bg-slate-950 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-[#2563eb] dark:focus:ring-[#00f0ff]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={coverSide}
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.22 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={
                        coverSide === "front"
                          ? "/book-front-cover.jpg"
                          : "/book-back-cover.jpg"
                      }
                      alt={
                        coverSide === "front"
                          ? "The AI-Augmented SDLC: From Classical Foundations to Agentic Software Delivery — Front Cover by Ali Cankal"
                          : "The AI-Augmented SDLC — Back Cover with book summary and author biography"
                      }
                      fill
                      sizes="(max-width: 640px) 340px, 370px"
                      priority
                      className="object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                    />
                  </motion.div>
                </AnimatePresence>

                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/75 text-white border border-white/15 backdrop-blur-md">
                  {coverSide === "front" ? "Click for Back Cover" : "Click for Front Cover"}
                </span>
              </button>

              {/* Front / Back Cover Switcher Thumbnails */}
              <div className="relative z-10 grid grid-cols-2 gap-3">
                {[
                  {
                    id: "front" as const,
                    label: "Front Cover",
                    src: "/book-front-cover.jpg",
                  },
                  {
                    id: "back" as const,
                    label: "Back Cover",
                    src: "/book-back-cover.jpg",
                  },
                ].map((item) => {
                  const active = coverSide === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setCoverSide(item.id);
                        trackEvent({ eventName: "book_action", toolName: "book", elementId: `book_cover_${item.id}`, elementLabel: item.label });
                      }}
                      className={`flex items-center gap-2.5 p-2 rounded-xl border transition-all cursor-pointer text-left ${
                        active
                          ? "glass border-[#2563eb] dark:border-[#00f0ff] shadow-md"
                          : "glass border-black/10 dark:border-white/10 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <div className="relative w-8 h-12 rounded-md overflow-hidden shrink-0 border border-black/10 dark:border-white/15">
                        <Image
                          src={item.src}
                          alt={item.label}
                          fill
                          sizes="32px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-foreground">
                          {item.label}
                        </div>
                        <div className="text-[10px] text-muted-foreground">
                          {active ? "Currently viewing" : "Switch view"}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Book Companion Button (Key-Gated Unlisted Hub) */}
              <Link
                href="/book/companion"
                rel="nofollow"
                onClick={() => trackEvent({ eventName: "book_action", toolName: "book", elementId: "book_companion_open", elementLabel: "Open Book Companion" })}
                className="relative z-10 w-full flex items-center justify-between gap-3 p-3.5 rounded-xl glass glass-hover border border-[#2563eb]/30 dark:border-[#00f0ff]/30 transition-all group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#00f0ff] dark:from-[#b52bff] dark:to-[#00f0ff] text-white flex items-center justify-center shrink-0 shadow-md">
                    <KeyRound className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="flex items-center gap-2">
                      <span className="text-xs sm:text-sm font-bold text-foreground">
                        Book Companion
                      </span>
                      <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-blue-500/10 dark:bg-purple-500/20 text-[#2563eb] dark:text-[#00f0ff] border border-blue-500/20">
                        KEY ACCESS
                      </span>
                    </div>
                    <div className="text-[11px] text-muted-foreground truncate">
                      Updates, Amendments &amp; Project Skills
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#2563eb] dark:text-[#00f0ff] shrink-0 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. Who This Book Is For */}
      <section className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border border-black/10 dark:border-white/10 text-xs font-semibold text-[#2563eb] dark:text-[#00f0ff]">
            <Users className="w-3.5 h-3.5" /> Who This Book Is For
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">
            Built for Both Rising Engineers &amp; Production Leads
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Whether you are mastering the SDLC for the first time or rolling out AI-assisted and agentic workflows across a team, every chapter meets you where you are.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BOOK_METADATA.audiences.map((track) => (
            <GlassContainer
              key={track.id}
              className="p-7 border border-black/10 dark:border-white/10 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-500/10 dark:bg-purple-500/20 text-[#2563eb] dark:text-[#00f0ff] border border-blue-500/20 dark:border-[#b52bff]/30">
                  {track.trackLabel}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold">{track.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {track.description}
                </p>
              </div>
              <ul className="space-y-2 pt-2 border-t border-black/10 dark:border-white/10">
                {track.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#2563eb] dark:text-[#00f0ff] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlassContainer>
          ))}
        </div>
      </section>

      {/* 3. Table of Contents */}
      <section id="toc" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold">
              Table of Contents
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Explore every part, chapter, and appendix inside the book—from classical SDLC foundations to agentic delivery and governance.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAllSections}
            className="self-start lg:self-auto px-4 py-2.5 rounded-xl glass glass-hover text-xs font-semibold border border-black/10 dark:border-white/15 cursor-pointer"
          >
            {isAllExpanded ? "Collapse All Sections" : "Expand All Sections"}
          </button>
        </div>

        {/* Search & Filter Controls */}
        <GlassContainer className="p-4 sm:p-5 border border-black/10 dark:border-white/10 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chapters, SDLC stages, UML, SDD, OWASP, UK GDPR, WalnutIQ, pinarlik.com..."
              aria-label="Search Table of Contents"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.05] border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb]/50 dark:focus:ring-[#00f0ff]/50"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedSection("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                selectedSection === "all"
                  ? "bg-[#2563eb] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] text-white border-transparent"
                  : "bg-black/[0.03] dark:bg-white/[0.04] border-black/10 dark:border-white/10 text-muted-foreground hover:text-foreground"
              }`}
            >
              All Sections
            </button>
            {TOC_SECTIONS.map((sec) => {
              const active = selectedSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setSelectedSection(sec.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                    active
                      ? "bg-[#2563eb] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] text-white border-transparent"
                      : "bg-black/[0.03] dark:bg-white/[0.04] border-black/10 dark:border-white/10 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {sec.shortLabel}
                </button>
              );
            })}
          </div>
        </GlassContainer>

        {/* Accordion Sections */}
        {filteredToc.length === 0 ? (
          <GlassContainer className="p-10 text-center space-y-4 border border-black/10 dark:border-white/10">
            <p className="text-sm text-muted-foreground">
              No chapters or topics matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedSection("all");
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2563eb] text-white text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
            </button>
          </GlassContainer>
        ) : (
          <div className="space-y-4">
            {filteredToc.map((section) => {
              const isOpen =
                Boolean(normalizedQuery) ||
                selectedSection !== "all" ||
                Boolean(expandedSections[section.id]);

              return (
                <div
                  key={section.id}
                  className="glass rounded-2xl border border-black/10 dark:border-white/10 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleSection(section.id)}
                    aria-expanded={isOpen}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors cursor-pointer"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-500/10 dark:bg-purple-500/20 text-[#2563eb] dark:text-[#00f0ff] border border-blue-500/20 dark:border-[#b52bff]/30">
                          {section.badge}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold">
                        {section.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        {section.subtitle}
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#2563eb] dark:text-[#00f0ff] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-black/10 dark:border-white/10 grid grid-cols-1 md:grid-cols-2 gap-4">
                          {section.items.map((item) => (
                            <div
                              key={`${section.id}-${item.number}-${item.title}`}
                              className="p-4 sm:p-5 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/10 dark:border-white/10 flex flex-col gap-2.5"
                            >
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-[#2563eb]/10 dark:bg-[#00f0ff]/15 text-[#2563eb] dark:text-[#00f0ff]">
                                  {item.number}
                                </span>
                                {item.stage && (
                                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-purple-500/10 dark:bg-[#b52bff]/20 text-purple-700 dark:text-purple-300">
                                    {item.stage}
                                  </span>
                                )}
                              </div>

                              <h4 className="font-bold text-base leading-snug">
                                {item.title}
                              </h4>

                              <ul className="space-y-1.5 text-xs text-muted-foreground leading-relaxed pt-1">
                                {item.bullets.map((b) => (
                                  <li key={b} className="flex items-start gap-2">
                                    <span className="text-[#2563eb] dark:text-[#00f0ff] font-bold">
                                      •
                                    </span>
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 4. Reader Updates & Upcoming Samples CTA */}
      <section>
        <GlassContainer className="p-8 md:p-12 border border-blue-500/20 dark:border-[#b52bff]/35 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 dark:bg-purple-500/20 text-[#2563eb] dark:text-[#00f0ff] text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" /> Reader Updates &amp; Chapter Samples
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold max-w-3xl mx-auto tracking-tight">
            Follow the Book or Request Team Training
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            <em>{BOOK_METADATA.primaryTitle}</em> is actively in progress, with chapter samples and companion walkthroughs alongside{" "}
            <strong>WalnutIQ</strong> and{" "}
            <a
              href="https://pinarlik.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#2563eb] dark:text-[#00f0ff] hover:underline"
            >
              pinarlik.com
            </a>{" "}
            being added as the book progresses. Register for early-access updates or enquire about AI-augmented SDLC workshops for your team.
          </p>
          <div className="flex flex-col sm:flex-row gap-3.5 justify-center pt-2">
            <Link
              href="/contact?topic=book"
              onClick={() => trackEvent({ eventName: "book_action", toolName: "book", elementId: "book_early_access_cta", elementLabel: "Register for Updates or Workshop" })}
              className="px-7 py-3.5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] text-white font-semibold text-sm transition-all shadow-lg flex items-center justify-center gap-2"
            >
              Register for Updates or Workshop <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/about"
              className="px-7 py-3.5 rounded-xl glass glass-hover font-semibold text-sm transition-all flex items-center justify-center gap-2 border border-black/10 dark:border-white/15"
            >
              About Ali Cankal &amp; Cankal Software
            </Link>
          </div>
        </GlassContainer>
      </section>
    </div>
  );
}
