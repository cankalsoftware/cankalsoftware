export type CompanionUpdateType =
  | "Update"
  | "Amendment"
  | "Model Refresh"
  | "Errata";

export interface CompanionUpdate {
  id: string;
  date: string;
  version: string;
  type: CompanionUpdateType;
  chapter: string;
  title: string;
  summary: string;
  details: string[];
}

export interface CompanionSkillMeta {
  slug: string;
  name: string;
  stage: string;
  triggers: string[];
  summary: string;
  capabilities: string[];
  available: boolean;
  isFolder: boolean;
}

export interface CompanionDriveDownload {
  slug: string;
  name: string;
  stage: string;
  summary: string;
  isFolder: boolean;
  kind: "skill" | "update";
}

export interface DownloadAllBundle {
  available: boolean;
  slug: "all-skills";
  isFolder: boolean;
}

export interface PublicCompanionPayload {
  updates: CompanionUpdate[];
  skills: CompanionSkillMeta[];
  driveSkills: CompanionDriveDownload[];
  updateDownloads: CompanionDriveDownload[];
  downloadAllBundle: DownloadAllBundle;
}

interface GlobalSkillRecord {
  slug: string;
  name: string;
  stage: string;
  triggers: string[];
  summary: string;
  capabilities: string[];
  envVarName: string;
}

interface InternalEnvDownload extends CompanionDriveDownload {
  url: string;
}

export type ResolvedDownloadTarget = { type: "redirect"; url: string };

export const BOOK_COMPANION_UPDATES: CompanionUpdate[] = [
  {
    id: "upd-2026-12-launch",
    date: "17 Dec 2026",
    version: "v1.0",
    type: "Update",
    chapter: "Preface & Chapter 0",
    title: "Book Companion Hub Launched for Readers",
    summary:
      "Welcome to the private reader hub for The AI-Augmented SDLC. All post-publication amendments, model refreshes, and downloadable global project skills are published here.",
    details: [
      "Track stage-by-stage updates for both the WalnutIQ mobile app and the pinarlik.com web platform.",
      "Download the 7 global engineering skills used throughout the book—individually or all together—compatible with Google Antigravity, Cursor, Claude Code, and VS Code.",
      "Bookmark this page—your reader session remains active for 30 days on this browser.",
    ],
  },
  {
    id: "upd-2026-12-ctx",
    date: "17 Dec 2026",
    version: "v1.1",
    type: "Model Refresh",
    chapter: "Chapter 2, Stage 2 & Chapter 16",
    title: "Context Engineering & Specification-Driven Discovery Alignment",
    summary:
      "Refined prompt patterns and repository-level instruction templates to reflect newer reasoning models and stricter context boundaries.",
    details: [
      "Split repository instructions cleanly into concise system rules, ADRs, and stage-specific specifications.",
      "Synchronised project-plan and bootstrap-project-agents scope & MoSCoW boundary templates.",
      "Clarified Model Context Protocol (MCP) permission scoping for local and cloud repositories.",
    ],
  },
  {
    id: "upd-2026-12-sec",
    date: "17 Dec 2026",
    version: "v1.2",
    type: "Amendment",
    chapter: "Chapter 11 (Stage 8) & Chapter 20",
    title: "EU AI Act (Aug 2026 Enforcement), UK NCSC & OWASP Agentic Updates",
    summary:
      "Updated Stage 8 Security, Privacy, Risk & Compliance guidance to reflect active EU AI Act Article 50 transparency enforcement and OWASP Agentic Security Initiative (ASI) controls.",
    details: [
      "Incorporated Digital Omnibus on AI (Regulation (EU) 2026/1744) deadline adjustments for Annex III (Dec 2027) and Annex I (Aug 2028) high-risk systems.",
      "Added OWASP ASI01–ASI10 mitigations inside bootstrap-project-agents ('Check OWASP') and iso-25010-audit.",
      "Cross-referenced Cankal Software's live diagnostic suite (/ai-governance, /owasp-check, /vulnerability-check) for pre-release checks.",
    ],
  },
  {
    id: "upd-2026-12-case",
    date: "17 Dec 2026",
    version: "v1.0",
    type: "Update",
    chapter: "Stages 1–12 Case Studies",
    title: "WalnutIQ & Pinarlik.com Companion Alignment",
    summary:
      "Clarified the dual case-study pairing across all 12 SDLC stages: WalnutIQ as the mobile application and pinarlik.com as its companion web platform.",
    details: [
      "WalnutIQ covers orchard operations, seasonal tree care, yield estimation, and wholesale trade on mobile.",
      "Pinarlik.com demonstrates end-to-end web architecture, accessibility, SEO/AEO/GEO, and CI/CD alongside the mobile lifecycle.",
    ],
  },
];

const GLOBAL_BOOK_SKILLS: GlobalSkillRecord[] = [
  {
    slug: "project-plan",
    name: "Project Plan, Epics & Scope Control",
    stage: "Stages 1–3 (Vision, Discovery & Feasibility)",
    triggers: ["New project", "Project scope", "project plan", "create epic"],
    envVarName: "BOOK_SKILL_PROJECT_PLAN_URL",
    summary:
      "Turns a raw product idea or existing codebase into a stress-tested specification under docs/epic/ using EGM Brainstorm multi-lens critique and interactive scope alignment.",
    capabilities: [
      "Portfolio MoSCoW boundaries (<= 60% Must-Have ceiling & Won't Have fence)",
      "WSJF Now–Next–Later roadmap sequencing & PESTEL invariants",
      "Feasibility study, ISO 31000 SWOT risk register & PERT/Monte Carlo plan",
    ],
  },
  {
    slug: "project-diagrams",
    name: "Project Architecture & Design Diagrams",
    stage: "Stage 4 (Architecture & Visual Modelling)",
    triggers: [
      "create project diagrams",
      "generate project diagrams",
      "update project diagrams",
    ],
    envVarName: "BOOK_SKILL_PROJECT_DIAGRAMS_URL",
    summary:
      "Generates standalone, codebase-grounded Mermaid (.mmd) architecture and design diagrams plus a companion docs/diagram/README.md guide traced directly to ADRs and Epics.",
    capabilities: [
      "C4 System Context (01) & Container Architecture (02) diagrams",
      "Core runtime Sequence flows (03) & Domain ERD/Class models (04)",
      "Epic & ADR dependency roadmap (05) verified against real source files",
    ],
  },
  {
    slug: "bootstrap-project-agents",
    name: "Bootstrap, SEO/AEO/GEO & OWASP Readiness",
    stage: "Stages 2, 6 & 8 (Context Setup, SEO & OWASP)",
    triggers: [
      "make project ai ready",
      "prep the project",
      "Check OWASP",
      "set up seo/aeo/geo",
    ],
    envVarName: "BOOK_SKILL_BOOTSTRAP_AGENTS_URL",
    summary:
      "Configures repository AI context (AGENTS.md, modular .agents/rules/, ADRs), sets up or audits SEO/AEO/GEO & IndexNow, and runs read-only OWASP 2025–2026 security audits.",
    capabilities: [
      "AGENTS.md golden-path defaults, governance & quality-and-security rules",
      "SEO, AEO, GEO, JSON-LD, llms.txt, sitemaps & IndexNow configuration",
      "Read-only OWASP Web (A01–A10), LLM (LLM01–10) & Agentic (ASI01–10) audit",
    ],
  },
  {
    slug: "code-standards",
    name: "Software Coding Standards Audit (MVC, SOLID & DRY)",
    stage: "Stages 4 & 6 (Layering & Code Quality)",
    triggers: ["check code standards", "check SOLID", "check DRY"],
    envVarName: "BOOK_SKILL_CODE_STANDARDS_URL",
    summary:
      "Performs a structured, read-only architectural and code-quality audit grounded in MVC/Layered separation of concerns, SOLID design principles, and Rule-of-Three DRY discipline.",
    capabilities: [
      "Phase 1 MVC / Model-View-Controller boundary & fat-controller check",
      "Phase 2 SOLID (SRP, OCP, LSP, ISP, DIP) & DRY duplication inspection",
      "Standardised scorecard & prioritised refactor map with file references",
    ],
  },
  {
    slug: "iso-25010-audit",
    name: "ISO/IEC 25010:2023 Product Quality Audit",
    stage: "Stages 7 & 8 (Quality Engineering & Release Assurance)",
    triggers: ["check iso", "ISO 25010 check", "ISO/IEC 25010 audit"],
    envVarName: "BOOK_SKILL_ISO_25010_URL",
    summary:
      "Evaluates software products against all 9 ISO/IEC 25010:2023 quality characteristics with zero overlap against OWASP or code-standards audits and a prioritised P0/P1/P2 roadmap.",
    capabilities: [
      "Assesses Functional Suitability, Performance Efficiency & Compatibility",
      "Verifies Interaction Capability (Usability), Reliability, Flexibility & Safety",
      "Delegates Security & Maintainability cleanly with evidence-backed scoring",
    ],
  },
  {
    slug: "project-decision-log",
    name: "Project Ideas, Requests & Decision Log",
    stage: "Cross-Cutting (Governance & Institutional Memory)",
    triggers: ["log this idea", "log request", "update project log"],
    envVarName: "BOOK_SKILL_DECISION_LOG_URL",
    summary:
      "Maintains docs/project-log.md as a single canonical, version-controlled history of product ideas, feature requests, architectural decisions, and referrals.",
    capabilities: [
      "Structured backlog, implemented decisions & referral sections",
      "Append-only history updates without overwriting prior records",
      "Public-repository safety check preventing secrets or local paths in logs",
    ],
  },
  {
    slug: "github-deploy-summary",
    name: "Standard GitHub Deployment Comment & Changelog",
    stage: "Stage 9 (Deployment, Release & DevOps)",
    triggers: ["github deploy comment", "git summary", "deploy changelog"],
    envVarName: "BOOK_SKILL_GITHUB_DEPLOY_URL",
    summary:
      "Inspects real uncommitted working-tree changes, checks for accidental secrets or temp artefacts, and generates Conventional Commit titles, PR changelogs, and git commands.",
    capabilities: [
      "Read-only git status, diff stats & recent commit inspection",
      "Pre-commit secret/env safety & release-checklist hygiene scan",
      "Standardised Markdown PR summary with verified build/test citations",
    ],
  },
];

function stripWrappingQuotes(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

/**
 * Validates that a configured download URL uses HTTPS and normalises standard
 * Google Drive file share links into direct download URLs whilst leaving folder links openable.
 */
export function resolveSafeDriveUrl(
  rawUrl: string
): { url: string; isFolder: boolean } | null {
  const cleaned = stripWrappingQuotes(rawUrl);
  if (!cleaned) return null;

  let parsed: URL;
  try {
    parsed = new URL(cleaned);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:") {
    return null;
  }

  if (parsed.hostname === "drive.google.com") {
    if (parsed.pathname.includes("/drive/folders/")) {
      return { url: parsed.toString(), isFolder: true };
    }

    const fileMatch = parsed.pathname.match(/\/file\/d\/([^/]+)/);
    if (fileMatch?.[1]) {
      return {
        url: `https://drive.google.com/uc?export=download&id=${encodeURIComponent(
          fileMatch[1]
        )}`,
        isFolder: false,
      };
    }

    const openId = parsed.searchParams.get("id");
    if (openId && parsed.pathname === "/open") {
      return {
        url: `https://drive.google.com/uc?export=download&id=${encodeURIComponent(
          openId
        )}`,
        isFolder: false,
      };
    }
  }

  return { url: parsed.toString(), isFolder: false };
}

function defaultMetaForKind(kind: "skill" | "update", index: number) {
  if (kind === "skill") {
    return {
      name:
        index === 1
          ? "Project Skills Pack (Google Drive)"
          : `Project Skill Pack #${index}`,
      stage: "Companion Skills",
      summary:
        "Downloadable project skills, prompts, and templates shared via Google Drive for readers of The AI-Augmented SDLC.",
    };
  }
  return {
    name:
      index === 1
        ? "Book Updates & Amendments Pack (Google Drive)"
        : `Updates & Amendments Pack #${index}`,
    stage: "Book Amendments",
    summary:
      "Post-publication book updates, chapter amendments, and companion notes shared via Google Drive.",
  };
}

interface ParsedSkillsEnv {
  bundleOverride: { url: string; isFolder: boolean } | null;
  slugOverrides: Map<string, { url: string; isFolder: boolean }>;
  extraDownloads: InternalEnvDownload[];
}

function parseEnvList(
  rawValue: string | undefined,
  kind: "skill" | "update",
  numberedPrefix: string
): InternalEnvDownload[] {
  const results: InternalEnvDownload[] = [];
  const slugPrefix = kind === "skill" ? "drive-skill" : "drive-update";
  const cleaned = rawValue ? stripWrappingQuotes(rawValue) : "";

  if (cleaned) {
    if (cleaned.startsWith("[")) {
      try {
        const parsed = JSON.parse(cleaned) as Array<{
          slug?: unknown;
          title?: unknown;
          name?: unknown;
          stage?: unknown;
          summary?: unknown;
          description?: unknown;
          url?: unknown;
        }>;
        if (Array.isArray(parsed)) {
          parsed.forEach((entry) => {
            if (typeof entry?.url !== "string") return;
            const safe = resolveSafeDriveUrl(entry.url);
            if (!safe) return;
            const idx = results.length + 1;
            const defaults = defaultMetaForKind(kind, idx);
            const slug =
              typeof entry.slug === "string" && entry.slug.trim()
                ? entry.slug.trim()
                : `${slugPrefix}-${idx}`;
            const title =
              (typeof entry.title === "string" && entry.title.trim()) ||
              (typeof entry.name === "string" && entry.name.trim()) ||
              defaults.name;
            const stage =
              (typeof entry.stage === "string" && entry.stage.trim()) ||
              defaults.stage;
            const summary =
              (typeof entry.summary === "string" && entry.summary.trim()) ||
              (typeof entry.description === "string" &&
                entry.description.trim()) ||
              defaults.summary;
            results.push({
              slug,
              name: title,
              stage,
              summary,
              url: safe.url,
              isFolder: safe.isFolder,
              kind,
            });
          });
        }
      } catch {
        // Ignore malformed JSON
      }
    } else {
      const segments = cleaned
        .split(";")
        .map((s) => s.trim())
        .filter(Boolean);

      for (const segment of segments) {
        const parts = segment.split("|").map((p) => p.trim());
        const idx = results.length + 1;
        const defaults = defaultMetaForKind(kind, idx);

        let name = defaults.name;
        let stage = defaults.stage;
        let summary = defaults.summary;
        let urlPart = "";
        let customSlug = `${slugPrefix}-${idx}`;

        if (parts.length === 1) {
          urlPart = parts[0] ?? "";
        } else if (parts.length === 2) {
          const maybeSlug = parts[0] || "";
          const isGlobalSlug = GLOBAL_BOOK_SKILLS.some(
            (s) => s.slug === maybeSlug
          );
          if (isGlobalSlug) {
            customSlug = maybeSlug;
          }
          name = maybeSlug || defaults.name;
          urlPart = parts[1] ?? "";
        } else if (parts.length === 3) {
          name = parts[0] || defaults.name;
          stage = parts[1] || defaults.stage;
          urlPart = parts[2] ?? "";
        } else if (parts.length >= 4) {
          name = parts[0] || defaults.name;
          stage = parts[1] || defaults.stage;
          summary = parts[2] || defaults.summary;
          urlPart = parts.slice(3).join("|");
        }

        const safe = resolveSafeDriveUrl(urlPart);
        if (!safe) continue;

        results.push({
          slug: customSlug,
          name,
          stage,
          summary,
          url: safe.url,
          isFolder: safe.isFolder,
          kind,
        });
      }
    }
  }

  for (let n = 1; n <= 30; n++) {
    const rawUrl = process.env[`${numberedPrefix}_${n}_URL`];
    if (!rawUrl) continue;
    const safe = resolveSafeDriveUrl(rawUrl);
    if (!safe) continue;

    const idx = results.length + 1;
    const defaults = defaultMetaForKind(kind, idx);
    const title =
      process.env[`${numberedPrefix}_${n}_TITLE`]?.trim() || defaults.name;
    const stage =
      process.env[`${numberedPrefix}_${n}_STAGE`]?.trim() || defaults.stage;
    const summary =
      process.env[`${numberedPrefix}_${n}_DESC`]?.trim() || defaults.summary;

    results.push({
      slug: `${slugPrefix}-env-${n}`,
      name: title,
      stage,
      summary,
      url: safe.url,
      isFolder: safe.isFolder,
      kind,
    });
  }

  return results;
}

function parseSkillsEnvConfig(): ParsedSkillsEnv {
  const rawSkills = process.env.BOOK_COMPANION_SKILLS
    ? stripWrappingQuotes(process.env.BOOK_COMPANION_SKILLS)
    : "";

  const slugOverrides = new Map<string, { url: string; isFolder: boolean }>();
  const globalSlugSet = new Set(GLOBAL_BOOK_SKILLS.map((s) => s.slug));

  // If BOOK_COMPANION_SKILLS is a single standalone URL (no ';' or '|'), treat it as the Download All bundle
  let bundleOverride: { url: string; isFolder: boolean } | null = null;
  if (rawSkills && !rawSkills.includes(";") && !rawSkills.includes("|") && !rawSkills.startsWith("[")) {
    bundleOverride = resolveSafeDriveUrl(rawSkills);
  }

  const parsedEntries = bundleOverride
    ? parseEnvList(undefined, "skill", "BOOK_COMPANION_SKILL")
    : parseEnvList(rawSkills, "skill", "BOOK_COMPANION_SKILL");

  const extraDownloads: InternalEnvDownload[] = [];
  for (const entry of parsedEntries) {
    if (globalSlugSet.has(entry.slug)) {
      slugOverrides.set(entry.slug, {
        url: entry.url,
        isFolder: entry.isFolder,
      });
    } else {
      extraDownloads.push(entry);
    }
  }

  const explicitAllRaw = process.env.BOOK_COMPANION_SKILLS_ALL_URL;
  const explicitAll = explicitAllRaw
    ? resolveSafeDriveUrl(explicitAllRaw)
    : null;

  return {
    bundleOverride: explicitAll || bundleOverride,
    slugOverrides,
    extraDownloads,
  };
}

function resolveGlobalSkillTarget(
  skill: GlobalSkillRecord,
  slugOverrides: Map<string, { url: string; isFolder: boolean }>
): { url: string; isFolder: boolean } | null {
  const directEnv = process.env[skill.envVarName];
  if (directEnv) {
    const resolved = resolveSafeDriveUrl(directEnv);
    if (resolved) return resolved;
  }
  return slugOverrides.get(skill.slug) ?? null;
}

function getEnvUpdateDownloads(): InternalEnvDownload[] {
  return parseEnvList(
    process.env.BOOK_COMPANION_UPDATES,
    "update",
    "BOOK_COMPANION_UPDATE"
  );
}

function stripDriveUrl(item: InternalEnvDownload): CompanionDriveDownload {
  return {
    slug: item.slug,
    name: item.name,
    stage: item.stage,
    summary: item.summary,
    isFolder: item.isFolder,
    kind: item.kind,
  };
}

export function getPublicCompanionPayload(): PublicCompanionPayload {
  const skillsConfig = parseSkillsEnvConfig();
  const updateDownloads = getEnvUpdateDownloads().map(stripDriveUrl);

  const skills: CompanionSkillMeta[] = GLOBAL_BOOK_SKILLS.map((skill) => {
    const target = resolveGlobalSkillTarget(skill, skillsConfig.slugOverrides);
    return {
      slug: skill.slug,
      name: skill.name,
      stage: skill.stage,
      triggers: skill.triggers,
      summary: skill.summary,
      capabilities: skill.capabilities,
      available: Boolean(target),
      isFolder: target?.isFolder ?? false,
    };
  });

  return {
    updates: BOOK_COMPANION_UPDATES,
    skills,
    driveSkills: skillsConfig.extraDownloads.map(stripDriveUrl),
    updateDownloads,
    downloadAllBundle: {
      available: Boolean(skillsConfig.bundleOverride),
      slug: "all-skills",
      isFolder: skillsConfig.bundleOverride?.isFolder ?? false,
    },
  };
}

export function resolveCompanionDownload(
  slug: string
): ResolvedDownloadTarget | null {
  const skillsConfig = parseSkillsEnvConfig();

  if (slug === "all-skills") {
    return skillsConfig.bundleOverride
      ? { type: "redirect", url: skillsConfig.bundleOverride.url }
      : null;
  }

  const globalSkill = GLOBAL_BOOK_SKILLS.find((s) => s.slug === slug);
  if (globalSkill) {
    const target = resolveGlobalSkillTarget(
      globalSkill,
      skillsConfig.slugOverrides
    );
    return target ? { type: "redirect", url: target.url } : null;
  }

  const extraMatch = [
    ...skillsConfig.extraDownloads,
    ...getEnvUpdateDownloads(),
  ].find((entry) => entry.slug === slug);

  return extraMatch ? { type: "redirect", url: extraMatch.url } : null;
}
