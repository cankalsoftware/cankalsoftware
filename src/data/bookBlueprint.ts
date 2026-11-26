export interface BookAudienceTrack {
  id: string;
  trackLabel: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface TocItem {
  number: string;
  stage?: string;
  title: string;
  bullets: string[];
}

export interface TocSection {
  id: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  badge: string;
  items: TocItem[];
}

export const BOOK_METADATA = {
  primaryTitle:
    "The AI-Augmented SDLC: From Classical Foundations to Agentic Software Delivery",
  shortTitle: "The AI-Augmented SDLC",
  author: "Ali Cankal (MSc)",
  authorUrl: "https://alicankal.com",
  imprint: "Cankal Software",
  imprintUrl: "https://cankalsoftware.com",
  audiences: [
    {
      id: "track-aspiring",
      trackLabel: "For New & Aspiring Developers",
      title: "New & Aspiring Software Developers",
      description:
        "Learn what the Software Development Life Cycle is, why every stage exists, and how modern software projects progress cleanly from initial vision to retirement.",
      highlights: [
        "Clear What, Why, and How explanations for every SDLC discipline",
        "Visual comparison of classical, AI-augmented, and agentic workflows",
        "Practical walkthroughs following WalnutIQ and pinarlik.com end to end",
      ],
    },
    {
      id: "track-practitioner",
      trackLabel: "For Experienced Engineers & Leads",
      title: "Experienced Developers & Technical Leads",
      description:
        "Adopt AI coding tools, context engineering, prompt patterns, agent workflows, and delivery governance without compromising production quality or security.",
      highlights: [
        "Specification-Driven Development and living ADRs as AI context",
        "Brownfield modernisation, AI code-review pitfalls, and mutation testing",
        "Human-in-the-loop quality gates, security controls, and UK GDPR & IP compliance",
      ],
    },
  ] satisfies BookAudienceTrack[],
};

export const TOC_SECTIONS: TocSection[] = [
  {
    id: "front-matter",
    shortLabel: "Front Matter",
    title: "Front Matter & Orientation",
    subtitle: "Why classical engineering discipline remains essential in the age of AI",
    badge: "Orientation",
    items: [
      {
        number: "Preface",
        title: "Why Classical Engineering Still Wins in the Age of AI",
        bullets: [
          "How to read this book as a new developer versus an experienced software engineer",
          "The core rule: upgrading execution without discarding engineering discipline",
        ],
      },
      {
        number: "Chapter 0",
        title: "The Living Online Case Studies — WalnutIQ & pinarlik.com",
        bullets: [
          "Introduction to the two companion projects followed from Stage 1 to Stage 12: the WalnutIQ mobile app and the pinarlik.com web platform",
          "How to follow each chapter alongside real product artefacts and lifecycle examples",
          "Comparing Traditional, AI-Augmented, and Agentic delivery flows with Human-in-the-Loop gates",
        ],
      },
    ],
  },
  {
    id: "part-1",
    shortLabel: "Part 1",
    title: "Part 1: Foundations — Delivery Models & The AI Shift",
    subtitle: "Understanding delivery models, context engineering, and the ACT + Contrast learning loop",
    badge: "Chapters 1–3",
    items: [
      {
        number: "Chapter 1",
        title: "Software Delivery Models Re-Examined",
        bullets: [
          "Waterfall, Agile (Scrum, Kanban, XP), DevOps, DevSecOps, Platform Engineering, and SRE",
          "How AI accelerates each delivery model without erasing its underlying trade-offs",
        ],
      },
      {
        number: "Chapter 2",
        title: "The AI Engineering Foundation Layer",
        bullets: [
          "Large Language Models (LLMs), reasoning models, and inference trade-offs",
          "Context Engineering: repository-level instruction files, system rules, architectural decision records (ADRs) as AI context, and Model Context Protocol (MCP)",
          "Retrieval-Augmented Generation (RAG), vector databases, and knowledge graphs",
          "Single-agent assistance versus multi-agent orchestration and tool-calling",
        ],
      },
      {
        number: "Chapter 3",
        title: "The ACT + Contrast Method",
        bullets: [
          "Why contrastive learning bridges classical habits and AI-native practices",
          "Applying Acknowledge, Communicate & Contrast, Apply (Think-Aloud Engineering), and Test & Govern on real software projects",
        ],
      },
    ],
  },
  {
    id: "part-2",
    shortLabel: "Part 2 (12 Stages)",
    title: "Part 2: The Unified SDLC — Classical Logic to Agentic Delivery",
    subtitle:
      "Twelve unified SDLC stages taking real-world software from initial vision to retirement, demonstrated alongside WalnutIQ and pinarlik.com.",
    badge: "Chapters 4–15 • Stages 1–12",
    items: [
      {
        number: "Chapter 4",
        stage: "Stage 1",
        title: "Vision, Strategy & Portfolio Planning",
        bullets: [
          "Merging classical Vision & Strategy with Portfolio, Programme & Product Planning",
          "Classical artefacts (business cases, charters, roadmaps) versus AI-assisted market synthesis, value-stream prioritisation, and executive alignment",
        ],
      },
      {
        number: "Chapter 5",
        stage: "Stage 2",
        title: "Discovery & Requirements Engineering",
        bullets: [
          "Classical elicitation, user stories, acceptance criteria, and functional/non-functional specifications",
          "Specification-Driven Development (SDD): writing unambiguous, machine-readable specifications and structured context that AI coding agents can execute reliably",
          "Catching requirement ambiguity, edge-case omissions, and hallucinated scope",
        ],
      },
      {
        number: "Chapter 6",
        stage: "Stage 3",
        title: "Solution Analysis, Feasibility & Delivery Planning",
        bullets: [
          "Technical, operational, and commercial feasibility studies",
          "Classical delivery planning artefacts (Gantt charts, SWOT analysis, risk registers, resource and capacity planning) contrasted with AI-assisted estimation, dependency mapping, and scenario modelling",
        ],
      },
      {
        number: "Chapter 7",
        stage: "Stage 4",
        title: "Architecture, Solution Design & Visual Modelling",
        bullets: [
          "System architecture, architectural decision records (ADRs), and design trade-offs",
          "Classical modelling artefacts regenerated and maintained as living code: UML (Use Case, Activity, Sequence, Class, Component, Deployment diagrams), ERD, C4 Model, BPMN, and Data Flow Diagrams (DFD)",
          "Keeping diagrams synchronised with real codebases using AI-assisted modelling pipelines",
        ],
      },
      {
        number: "Chapter 8",
        stage: "Stage 5",
        title: "UX, UI & Product Experience",
        bullets: [
          "User journeys, wireframing, accessibility (WCAG), design systems, and usability testing",
          "AI-assisted prototyping, component generation, design-to-code handoffs, and guarding against generic or inaccessible AI-generated interfaces",
        ],
      },
      {
        number: "Chapter 9",
        stage: "Stage 6",
        title: "Solution Development & Legacy Modernisation",
        bullets: [
          "Greenfield AI-driven development: pair programming, IDE agents, scaffolding, and modular boundaries",
          "Brownfield & Legacy Codebase Modernisation: AI-assisted codebase archaeology, characterisation testing, safe incremental refactoring, and dependency upgrades",
          "AI Code-Review Anti-Patterns & Technical Debt Velocity: preventing rubber-stamping traps, hallucinated packages and APIs, subtle logic bugs, over-engineering, and maintainability decay",
        ],
      },
      {
        number: "Chapter 10",
        stage: "Stage 7",
        title: "Quality Engineering & Automated Testing",
        bullets: [
          "Unit, integration, contract, end-to-end, performance, and regression testing",
          "AI-powered test generation, mutation testing, self-healing suites, and preventing AI from writing tautological tests that merely validate buggy AI code",
        ],
      },
      {
        number: "Chapter 11",
        stage: "Stage 8",
        title: "Security, Privacy, Risk & Compliance",
        bullets: [
          "Threat modelling, SAST/DAST, dependency scanning, and secure-by-design controls",
          "AI-era security threats: prompt injection, secret leakage, insecure generated code patterns, and software supply-chain risks",
          "Legal, Intellectual Property (IP), Open-Source Licensing, UK GDPR, and Data Privacy: managing training-data exposure, licensing compliance, and human accountability",
        ],
      },
      {
        number: "Chapter 12",
        stage: "Stage 9",
        title: "Deployment, Release Management & DevOps",
        bullets: [
          "CI/CD pipelines, Infrastructure as Code (IaC), release strategies (blue/green, canary, feature flags), and rollback discipline",
          "AI-assisted pipeline authoring, automated release notes, pre-deployment risk checks, and agentic deployment guardrails",
        ],
      },
      {
        number: "Chapter 13",
        stage: "Stage 10",
        title: "Transition, Organisational Adoption & Change",
        bullets: [
          "Cutover planning, operational readiness reviews, user training, documentation, and stakeholder handoffs",
          "AI-assisted onboarding guides, runbook generation, and managing human resistance during rapid delivery cycles",
        ],
      },
      {
        number: "Chapter 14",
        stage: "Stage 11",
        title: "Operations, Observability & Product Analytics",
        bullets: [
          "Service management (ITSM), logging, metrics, distributed tracing, alerting, SLAs/SLOs, and product telemetry",
          "AIOps, AI-assisted incident triage, root-cause analysis, anomaly detection, and avoiding automated alert-fatigue loops",
        ],
      },
      {
        number: "Chapter 15",
        stage: "Stage 12",
        title: "Continuous Improvement, Product Evolution & System Retirement",
        bullets: [
          "Retrospectives, feedback loops, A/B experimentation, and agentic product optimisation",
          "System Retirement & Decommissioning: safe sunsetting of legacy systems, regulatory data archiving and migration, dependency tear-down, and responsible wind-down of AI models, prompts, and third-party integrations",
        ],
      },
    ],
  },
  {
    id: "part-3",
    shortLabel: "Part 3",
    title: "Part 3: Cross-Cutting AI Engineering Assets",
    subtitle: "Reusable patterns for context, agent orchestration, institutional knowledge, and evaluation",
    badge: "Chapters 16–19",
    items: [
      {
        number: "Chapter 16",
        title: "Prompt & Context Engineering Patterns",
        bullets: [
          "Durable prompt design patterns, structured outputs, few-shot grounding, chain-of-verification, and repository context architecture",
        ],
      },
      {
        number: "Chapter 17",
        title: "Designing Reliable AI Agents & Multi-Agent Workflows",
        bullets: [
          "Agent roles, memory boundaries, tool permissions, deterministic orchestration versus autonomous loops, and escalation triggers",
        ],
      },
      {
        number: "Chapter 18",
        title: "Organisational Knowledge Architecture",
        bullets: [
          "Turning living documentation, ADRs, RAG pipelines, vector stores, and knowledge graphs into shared institutional memory",
        ],
      },
      {
        number: "Chapter 19",
        title: "AI & Model Evaluation Frameworks",
        bullets: [
          "Unifying model benchmarking and AI workflow evaluation: golden datasets, automated evals, regression checks, latency/cost budgets, and human grading",
        ],
      },
    ],
  },
  {
    id: "part-4",
    shortLabel: "Part 4",
    title: "Part 4: Governance, Operating Model & Delivery Assurance",
    subtitle: "Enterprise accountability, RACI clarity, and lightweight stage-gate assurance",
    badge: "Chapters 20–21",
    items: [
      {
        number: "Chapter 20",
        title: "Human-in-the-Loop Operating Model & RACI",
        bullets: [
          "Aligning the Architecture Review Board, Design Authority, and AI Governance Board without bureaucratic paralysis",
          "Explicit human legal, ethical, and professional accountability for every AI-assisted artefact shipped to production",
        ],
      },
      {
        number: "Chapter 21",
        title: "Stage Gates, Quality Assurance & Change Control",
        bullets: [
          "Practical stage-gate criteria, Risk & Compliance frameworks, Quality Management, Audit & Assurance trails, Change Control, and Release Governance",
        ],
      },
    ],
  },
  {
    id: "part-5",
    shortLabel: "Part 5",
    title: "Part 5: People, Roles & Career Transition Paths",
    subtitle: "How engineering disciplines evolve and how teams upskill practically in 90 days",
    badge: "Chapters 22–23",
    items: [
      {
        number: "Chapter 22",
        title: "How Software Engineering Roles Are Evolving",
        bullets: [
          "Before-and-now transition guides for Business Analysts, Product Owners, Solution Architects, Software Developers, QA/Test Engineers, and DevOps Engineers",
        ],
      },
      {
        number: "Chapter 23",
        title: "Emerging Specialisations & 30-60-90 Day Upskilling Plans",
        bullets: [
          "AI Engineer, Context & Prompt Engineering capability, and Agent Engineering capability—paired with practical career roadmaps for juniors and veterans",
        ],
      },
    ],
  },
  {
    id: "appendices",
    shortLabel: "Appendices",
    title: "Appendices & Companion Toolkit",
    subtitle: "Decision matrices, master checklists, and role-based starter templates",
    badge: "Appendices A–C",
    items: [
      {
        number: "Appendix A",
        title: "Tools, Platforms & Ecosystems Selection Matrix",
        bullets: [
          "Decision matrices covering Business Analysis, Architecture, Modelling, UX/UI, Development, Testing, Security, DevOps, Observability, AI Agent Platforms, LLM Platforms, and Knowledge Management",
        ],
      },
      {
        number: "Appendix B",
        title: "Master End-to-End Stage-Gate & Artefact Checklist",
        bullets: [
          "Compact stage-by-stage verification checklist spanning Vision (Stage 1) through System Retirement (Stage 12)",
        ],
      },
      {
        number: "Appendix C",
        title: "Role-Based Prompt & Accelerator Starter Pack",
        bullets: [
          "Curated starter templates for Business Analysts, Product Owners, Architects, Developers, Testers, Security, and DevOps",
        ],
      },
    ],
  },
];
