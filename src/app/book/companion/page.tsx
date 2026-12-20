"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { GlassContainer } from "@/components/UIComponents";
import type {
  CompanionUpdateType,
  PublicCompanionPayload,
} from "@/lib/bookCompanionData";
import {
  KeyRound,
  Lock,
  Unlock,
  ArrowLeft,
  Download,
  FileCode2,
  Sparkles,
  CheckCircle2,
  Search,
  Eye,
  EyeOff,
  LogOut,
  Terminal,
  BookOpen,
  AlertCircle,
  RotateCcw,
  ExternalLink,
  FolderOpen,
  PackageCheck,
  Clock,
} from "lucide-react";

type CompanionTab = "updates" | "skills";
type UpdateFilter = "All" | CompanionUpdateType;

export default function BookCompanionPage() {
  const [loadingSession, setLoadingSession] = useState(true);
  const [unlocked, setUnlocked] = useState(false);
  const [data, setData] = useState<PublicCompanionPayload | null>(null);

  const [accessKey, setAccessKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [activeTab, setActiveTab] = useState<CompanionTab>("updates");
  const [updateFilter, setUpdateFilter] = useState<UpdateFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [downloadingAll, setDownloadingAll] = useState(false);

  useEffect(() => {
    let active = true;
    async function checkSession() {
      try {
        const res = await fetch("/api/book-companion/content", {
          cache: "no-store",
        });
        if (!active) return;
        if (res.ok) {
          const json = (await res.json()) as {
            unlocked?: boolean;
            data?: PublicCompanionPayload;
          };
          if (json.unlocked && json.data) {
            setUnlocked(true);
            setData(json.data);
          }
        }
      } catch {
        // Leave locked if session check fails
      } finally {
        if (active) setLoadingSession(false);
      }
    }
    checkSession();
    return () => {
      active = false;
    };
  }, []);

  const handleUnlock = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!accessKey.trim()) {
      setErrorMsg("Please enter the access key from your book.");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/book-companion/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: accessKey }),
      });

      const json = (await res.json()) as {
        unlocked?: boolean;
        data?: PublicCompanionPayload;
        error?: string;
      };

      if (res.ok && json.unlocked && json.data) {
        setUnlocked(true);
        setData(json.data);
        setAccessKey("");
      } else {
        setErrorMsg(
          json.error ||
            "Invalid book companion key. Please verify the key printed in your book."
        );
      }
    } catch {
      setErrorMsg("Unable to verify key right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLock = async () => {
    try {
      await fetch("/api/book-companion/verify", { method: "DELETE" });
    } catch {
      // Clear local state regardless
    }
    setUnlocked(false);
    setData(null);
    setAccessKey("");
    setErrorMsg("");
  };

  const filteredUpdates = useMemo(() => {
    if (!data) return [];
    const q = searchQuery.trim().toLowerCase();
    return data.updates.filter((upd) => {
      if (updateFilter !== "All" && upd.type !== updateFilter) return false;
      if (!q) return true;
      const haystack = [
        upd.title,
        upd.summary,
        upd.chapter,
        upd.version,
        upd.type,
        ...upd.details,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [data, updateFilter, searchQuery]);

  const availableDownloadSlugs = useMemo(() => {
    if (!data) return [];
    const skillSlugs = data.skills.filter((s) => s.available).map((s) => s.slug);
    const extraSlugs = data.driveSkills.map((d) => d.slug);
    return [...skillSlugs, ...extraSlugs];
  }, [data]);

  const handleDownloadAllAvailable = async () => {
    if (availableDownloadSlugs.length === 0 || downloadingAll) return;
    setDownloadingAll(true);
    try {
      for (const slug of availableDownloadSlugs) {
        window.open(`/api/book-companion/download/${slug}`, "_blank", "noopener,noreferrer");
        await new Promise((resolve) => setTimeout(resolve, 300));
      }
    } finally {
      setDownloadingAll(false);
    }
  };

  const badgeStyleForType = (type: CompanionUpdateType) => {
    switch (type) {
      case "Amendment":
        return "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/25";
      case "Model Refresh":
        return "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/25";
      case "Errata":
        return "bg-red-500/15 text-red-700 dark:text-rose-300 border-red-500/25";
      default:
        return "bg-blue-500/15 text-[#2563eb] dark:text-[#00f0ff] border-blue-500/25";
    }
  };

  if (loadingSession) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center gap-4">
        <div className="w-10 h-10 border-4 border-blue-500/20 border-t-[#2563eb] dark:border-t-[#00f0ff] rounded-full animate-spin" />
        <p className="text-sm text-muted-foreground">
          Checking reader session...
        </p>
      </div>
    );
  }

  const totalSkillsCount = data
    ? data.skills.length + data.driveSkills.length
    : 0;

  return (
    <div className="pt-4 pb-16 md:pt-6 md:pb-20 relative min-h-[75vh]">
      {/* Locked Popup Modal Card */}
      {!unlocked && (
        <div className="relative py-8 sm:py-14 flex items-center justify-center">
          {/* Subtle Locked Preview Backdrop */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none select-none opacity-30 blur-md overflow-hidden flex flex-col gap-6"
          >
            <div className="h-24 rounded-2xl glass border border-black/10 dark:border-white/10" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="h-52 rounded-2xl glass border border-black/10 dark:border-white/10" />
              <div className="h-52 rounded-2xl glass border border-black/10 dark:border-white/10" />
            </div>
          </div>

          {/* Popup Card */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="companion-access-heading"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 w-full max-w-md"
          >
            <GlassContainer className="p-7 sm:p-8 border border-[#2563eb]/30 dark:border-[#00f0ff]/35 shadow-2xl space-y-6 bg-white/90 dark:bg-[#070514]/90 backdrop-blur-2xl">
              <div className="flex items-start justify-between gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#00f0ff] dark:from-[#b52bff] dark:to-[#00f0ff] text-white flex items-center justify-center shadow-lg shrink-0">
                  <KeyRound className="w-6 h-6" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25">
                  <Lock className="w-3 h-3" /> Reader Key Required
                </span>
              </div>

              <div className="space-y-2">
                <h1
                  id="companion-access-heading"
                  className="text-2xl font-extrabold tracking-tight"
                >
                  Book Companion Access
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Enter the reader access key printed inside{" "}
                  <strong className="text-foreground">
                    The AI-Augmented SDLC
                  </strong>{" "}
                  to view post-publication updates, chapter amendments, and downloadable global project skills.
                </p>
              </div>

              <form onSubmit={handleUnlock} className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="book-companion-key"
                    className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    Book Access Key
                  </label>
                  <div className="relative">
                    <input
                      id="book-companion-key"
                      type={showKey ? "text" : "password"}
                      value={accessKey}
                      onChange={(e) => {
                        setAccessKey(e.target.value);
                        if (errorMsg) setErrorMsg("");
                      }}
                      placeholder="Enter key from your book..."
                      autoComplete="off"
                      autoFocus
                      className="w-full pl-4 pr-11 py-3 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-black/15 dark:border-white/15 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#2563eb]/50 dark:focus:ring-[#00f0ff]/50"
                    />
                    <button
                      type="button"
                      onClick={() => setShowKey((prev) => !prev)}
                      aria-label={showKey ? "Hide access key" : "Show access key"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer p-1"
                    >
                      {showKey ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {errorMsg && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/25 text-xs text-red-600 dark:text-rose-400">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] dark:hover:opacity-90 text-white font-semibold text-sm transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? (
                    "Verifying Key..."
                  ) : (
                    <>
                      <Unlock className="w-4 h-4" /> Unlock Book Companion
                    </>
                  )}
                </button>
              </form>

              <div className="pt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                <Link
                  href="/book"
                  className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Book Page
                </Link>
                <Link
                  href="/contact?topic=book"
                  className="font-semibold text-[#2563eb] dark:text-[#00f0ff] hover:underline"
                >
                  Need help with your key?
                </Link>
              </div>
            </GlassContainer>
          </motion.div>
        </div>
      )}

      {/* Unlocked Companion Hub */}
      {unlocked && data && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-10"
        >
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-black/10 dark:border-white/10">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Reader Key Verified
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full glass border border-black/10 dark:border-white/10 text-muted-foreground">
                  <BookOpen className="w-3 h-3 text-[#2563eb] dark:text-[#00f0ff]" />
                  The AI-Augmented SDLC
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Book Companion Hub
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Private learner access to post-publication updates, chapter amendments, model refreshes, and the global engineering skills used throughout the book.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
              <Link
                href="/book"
                className="px-4 py-2.5 rounded-xl glass glass-hover text-xs font-semibold border border-black/10 dark:border-white/15 inline-flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Book Overview
              </Link>
              <button
                type="button"
                onClick={handleLock}
                className="px-4 py-2.5 rounded-xl glass glass-hover text-xs font-semibold border border-black/10 dark:border-white/15 inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" /> Lock Companion
              </button>
            </div>
          </div>

          {/* Primary Tab Switcher */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setActiveTab("updates")}
              className={`px-5 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer inline-flex items-center gap-2 border ${
                activeTab === "updates"
                  ? "bg-[#2563eb] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] text-white border-transparent shadow-md"
                  : "glass border-black/10 dark:border-white/10 text-muted-foreground hover:text-foreground"
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Updates &amp; Amendments ({data.updates.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("skills")}
              className={`px-5 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer inline-flex items-center gap-2 border ${
                activeTab === "skills"
                  ? "bg-[#2563eb] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] text-white border-transparent shadow-md"
                  : "glass border-black/10 dark:border-white/10 text-muted-foreground hover:text-foreground"
              }`}
            >
              <FileCode2 className="w-4 h-4" />
              Downloadable Project Skills ({totalSkillsCount})
            </button>
          </div>

          {/* Tab 1: Updates & Amendments */}
          {activeTab === "updates" && (
            <div className="space-y-6">
              {data.updateDownloads.length > 0 && (
                <GlassContainer className="p-5 sm:p-6 border border-[#2563eb]/25 dark:border-[#00f0ff]/25 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm sm:text-base font-bold">
                      Downloadable Updates &amp; Amendments (Google Drive)
                    </h2>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-500/10 dark:bg-purple-500/20 text-[#2563eb] dark:text-[#00f0ff]">
                      Google Drive
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {data.updateDownloads.map((item) => (
                      <div
                        key={item.slug}
                        className="p-4 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 flex flex-col gap-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-500/10 dark:bg-[#00f0ff]/15 text-[#2563eb] dark:text-[#00f0ff]">
                            {item.stage}
                          </span>
                        </div>
                        <h3 className="font-bold text-sm">{item.name}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed flex-grow">
                          {item.summary}
                        </p>
                        <a
                          href={`/api/book-companion/download/${item.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-2.5 px-4 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] text-white font-semibold text-xs transition-all shadow-md flex items-center justify-center gap-2"
                        >
                          {item.isFolder ? (
                            <>
                              <FolderOpen className="w-4 h-4" /> Open Drive Folder{" "}
                              <ExternalLink className="w-3.5 h-3.5" />
                            </>
                          ) : (
                            <>
                              <Download className="w-4 h-4" /> Download from Google Drive
                            </>
                          )}
                        </a>
                      </div>
                    ))}
                  </div>
                </GlassContainer>
              )}

              <GlassContainer className="p-4 sm:p-5 border border-black/10 dark:border-white/10 space-y-4">
                <div className="relative">
                  <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search updates, chapters, WalnutIQ, EU AI Act, skills..."
                    aria-label="Search book updates and amendments"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.05] border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb]/50 dark:focus:ring-[#00f0ff]/50"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      "All",
                      "Update",
                      "Amendment",
                      "Model Refresh",
                      "Errata",
                    ] as const
                  ).map((filter) => {
                    const active = updateFilter === filter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setUpdateFilter(filter)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                          active
                            ? "bg-[#2563eb] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] text-white border-transparent"
                            : "bg-black/[0.03] dark:bg-white/[0.04] border-black/10 dark:border-white/10 text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {filter}
                      </button>
                    );
                  })}
                </div>
              </GlassContainer>

              {filteredUpdates.length === 0 ? (
                <GlassContainer className="p-10 text-center space-y-4 border border-black/10 dark:border-white/10">
                  <p className="text-sm text-muted-foreground">
                    No updates or amendments matched your current filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setUpdateFilter("All");
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2563eb] text-white text-xs font-semibold cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
                  </button>
                </GlassContainer>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {filteredUpdates.map((upd) => (
                    <GlassContainer
                      key={upd.id}
                      className="p-6 border border-black/10 dark:border-white/10 flex flex-col gap-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badgeStyleForType(
                              upd.type
                            )}`}
                          >
                            {upd.type}
                          </span>
                          <span className="text-xs font-mono font-semibold text-[#2563eb] dark:text-[#00f0ff]">
                            {upd.version}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground font-mono">
                          {upd.date}
                        </span>
                      </div>

                      <div className="text-xs font-semibold text-muted-foreground">
                        Applies to: <span className="text-foreground">{upd.chapter}</span>
                      </div>

                      <h2 className="text-lg font-bold leading-snug">
                        {upd.title}
                      </h2>

                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {upd.summary}
                      </p>

                      <ul className="space-y-1.5 pt-3 border-t border-black/10 dark:border-white/10 mt-auto">
                        {upd.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2 text-xs text-foreground/90"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#2563eb] dark:text-[#00f0ff] shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </GlassContainer>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Downloadable Project Skills */}
          {activeTab === "skills" && (
            <div className="space-y-6">
              {/* Skills Header Bar + Download All Action */}
              <GlassContainer className="p-5 sm:p-6 border border-[#2563eb]/25 dark:border-[#00f0ff]/25 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg sm:text-xl font-bold">
                      Global Engineering Skills Used Throughout the Book
                    </h2>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-500/10 dark:bg-purple-500/20 text-[#2563eb] dark:text-[#00f0ff] border border-blue-500/20">
                      {data.skills.length} Global Skills
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Download individual skill packages or grab the complete suite for your AI coding workspace.
                  </p>
                </div>

                {data.downloadAllBundle.available ? (
                  <a
                    href={`/api/book-companion/download/${data.downloadAllBundle.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] text-white font-semibold text-xs sm:text-sm transition-all shadow-md inline-flex items-center justify-center gap-2 shrink-0"
                  >
                    {data.downloadAllBundle.isFolder ? (
                      <>
                        <FolderOpen className="w-4 h-4" /> Open All Skills Folder{" "}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <>
                        <PackageCheck className="w-4 h-4" /> Download All Skills (Google Drive)
                      </>
                    )}
                  </a>
                ) : availableDownloadSlugs.length > 0 ? (
                  <button
                    type="button"
                    onClick={handleDownloadAllAvailable}
                    disabled={downloadingAll}
                    className="px-5 py-3 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] text-white font-semibold text-xs sm:text-sm transition-all shadow-md inline-flex items-center justify-center gap-2 shrink-0 disabled:opacity-50 cursor-pointer"
                  >
                    <PackageCheck className="w-4 h-4" />
                    {downloadingAll
                      ? "Opening Downloads..."
                      : `Download All Available (${availableDownloadSlugs.length})`}
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20 shrink-0">
                    <Clock className="w-3.5 h-3.5" /> Drive Links Coming Soon
                  </span>
                )}
              </GlassContainer>

              {/* Extra Custom Drive Skill Bundles (if configured in .env) */}
              {data.driveSkills.length > 0 && (
                <GlassContainer className="p-6 border border-black/10 dark:border-white/10 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-bold">
                      Additional Companion Packages (Google Drive)
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-500/10 dark:bg-purple-500/20 text-[#2563eb] dark:text-[#00f0ff]">
                      Google Drive
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {data.driveSkills.map((item) => (
                      <div
                        key={item.slug}
                        className="p-5 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 flex flex-col gap-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-[#2563eb]/10 dark:bg-[#00f0ff]/15 text-[#2563eb] dark:text-[#00f0ff]">
                            {item.stage}
                          </span>
                          <span className="text-[10px] font-mono text-muted-foreground">
                            {item.isFolder ? "Shared Folder" : "Direct Download"}
                          </span>
                        </div>
                        <h4 className="font-bold text-base leading-snug">
                          {item.name}
                        </h4>
                        <p className="text-xs text-muted-foreground leading-relaxed flex-grow">
                          {item.summary}
                        </p>
                        <a
                          href={`/api/book-companion/download/${item.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-auto w-full py-3 px-4 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] text-white font-semibold text-xs transition-all shadow-md flex items-center justify-center gap-2"
                        >
                          {item.isFolder ? (
                            <>
                              <FolderOpen className="w-4 h-4" /> Open Google Drive Folder{" "}
                              <ExternalLink className="w-3.5 h-3.5" />
                            </>
                          ) : (
                            <>
                              <Download className="w-4 h-4" /> Download from Google Drive
                            </>
                          )}
                        </a>
                      </div>
                    ))}
                  </div>
                </GlassContainer>
              )}

              {/* All 7 Global Skills */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {data.skills.map((skill) => (
                  <GlassContainer
                    key={skill.slug}
                    className="p-6 border border-black/10 dark:border-white/10 flex flex-col gap-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-[#2563eb]/10 dark:bg-[#00f0ff]/15 text-[#2563eb] dark:text-[#00f0ff]">
                        {skill.stage}
                      </span>
                      <code className="text-[11px] font-mono px-2 py-0.5 rounded bg-black/5 dark:bg-white/10 text-muted-foreground">
                        {skill.slug}
                      </code>
                    </div>

                    <h3 className="text-lg font-bold leading-snug">
                      {skill.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {skill.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {skill.triggers.map((trigger) => (
                        <span
                          key={trigger}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/[0.04] dark:bg-white/[0.06] border border-black/10 dark:border-white/10 text-foreground/85"
                        >
                          &ldquo;{trigger}&rdquo;
                        </span>
                      ))}
                    </div>

                    <ul className="space-y-1.5 pt-3 border-t border-black/10 dark:border-white/10">
                      {skill.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2 text-xs text-foreground/90"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2563eb] dark:text-[#00f0ff] shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 mt-auto">
                      {skill.available ? (
                        <a
                          href={`/api/book-companion/download/${skill.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-3 px-4 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] dark:hover:opacity-90 text-white font-semibold text-xs transition-all shadow-md flex items-center justify-center gap-2"
                        >
                          {skill.isFolder ? (
                            <>
                              <FolderOpen className="w-4 h-4" /> Open Skill Folder{" "}
                              <ExternalLink className="w-3.5 h-3.5" />
                            </>
                          ) : (
                            <>
                              <Download className="w-4 h-4" /> Download Skill (Google Drive)
                            </>
                          )}
                        </a>
                      ) : (
                        <div className="w-full py-2.5 px-4 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 text-muted-foreground font-semibold text-xs flex items-center justify-center gap-2">
                          <Clock className="w-3.5 h-3.5" /> Google Drive Link Pending
                        </div>
                      )}
                    </div>
                  </GlassContainer>
                ))}
              </div>

              {/* Quick Usage Guide */}
              <GlassContainer className="p-6 border border-black/10 dark:border-white/10 flex flex-col sm:flex-row items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 dark:bg-white/5 flex items-center justify-center text-[#2563eb] dark:text-[#00f0ff] shrink-0">
                  <Terminal className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold">
                    How to Install Global Book Skills
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Extract each downloaded skill folder into your global agent skills directory (or per-project under <code className="font-mono">.agents/skills/&lt;skill-slug&gt;/SKILL.md</code> for Google Antigravity) so triggers like <code className="font-mono">&ldquo;Check OWASP&rdquo;</code>, <code className="font-mono">&ldquo;check code standards&rdquo;</code>, and <code className="font-mono">&ldquo;create project diagrams&rdquo;</code> activate automatically across projects.
                  </p>
                </div>
              </GlassContainer>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
