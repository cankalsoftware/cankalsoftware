export interface GovernanceMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ShadowAiFinding {
  id: string;
  stat: string;
  title: string;
  summary: string;
  control: string;
}

export interface EuAiActMilestone {
  date: string;
  title: string;
  status: "In Force" | "Active Enforcement" | "Upcoming";
  summary: string;
}

export interface EuAiActPenaltyTier {
  tier: string;
  scope: string;
  maxFine: string;
  turnoverCap: string;
  examples: string;
}

export interface UkGovernancePillar {
  id: string;
  institution: string;
  title: string;
  badge: string;
  summary: string;
  keyControls: string[];
}

export interface OwaspAiRisk {
  code: string;
  title: string;
  severity: "Critical" | "High";
  risk: string;
  mitigation: string;
}

export interface GovernanceFramework {
  id: string;
  name: string;
  nature: string;
  pillars: string[];
  roleInStack: string;
}

export interface ComplianceToolMapping {
  name: string;
  href: string;
  badge: string;
  frameworks: string[];
  whatItVerifies: string;
  ctaLabel: string;
}

export interface ReadinessCheckItem {
  id: string;
  category: string;
  control: string;
  reference: string;
}

export const GOVERNANCE_KEY_METRICS: GovernanceMetric[] = [
  {
    value: "75–80%",
    label: "Workplace AI Adoption",
    detail: "Knowledge workers regularly using AI—often via unapproved personal accounts",
  },
  {
    value: "Only 25%",
    label: "Full Enterprise Visibility",
    detail: "Organisations with comprehensive insight into employee AI tool usage",
  },
  {
    value: "€35M / 7%",
    label: "Max EU AI Act Penalty",
    detail: "Tier 1 statutory ceiling for prohibited AI practices (Article 99)",
  },
  {
    value: "+$400K–$670K",
    label: "Shadow AI Breach Premium",
    detail: "Added average breach cost when unapproved AI exposure is involved",
  },
];

export const SHADOW_AI_FINDINGS: ShadowAiFinding[] = [
  {
    id: "byoai",
    stat: "52–78%",
    title: "Bring Your Own AI (BYOAI) Prevalence",
    summary:
      "More than half of employees use unapproved AI tools at work, with 47% to 60% relying on personal accounts that strip away enterprise data-processing agreements.",
    control: "Deploy sanctioned, tenant-isolated enterprise AI workspaces instead of ineffective bans.",
  },
  {
    id: "visibility",
    stat: "25–40%",
    title: "Policy & Incident-Response Blind Spots",
    summary:
      "Up to 40% of enterprises lack an active AI policy, only 37% monitor Shadow AI channels, and over 56% of security teams do not know how quickly they could halt an unapproved AI integration.",
    control: "Adopt AI-aware CASB/SSPM discovery and audit unauthorised browser extensions and IDE plugins.",
  },
  {
    id: "leakage",
    stat: "39.7%",
    title: "Sensitive Data & IP Exfiltration",
    summary:
      "Nearly 40% of enterprise AI interactions involve sensitive corporate information—including source code, customer PII, and financial data—pasted into external consumer models.",
    control: "Enforce DLP guardrails, prompt redaction, and strict classification boundaries on external LLMs.",
  },
  {
    id: "breach-impact",
    stat: "65%",
    title: "Customer Data Exposure in Incidents",
    summary:
      "Roughly 1 in 5 data breaches now link back to Shadow AI channels, and 65% of those incidents expose customer personal data—triggering GDPR and EU AI Act liability.",
    control: "Combine legal privacy notices, PECR/GDPR consent enforcement, and continuous perimeter scanning.",
  },
];

export const EU_AI_ACT_TIMELINE: EuAiActMilestone[] = [
  {
    date: "2 Feb 2025",
    title: "Prohibited AI Practices & AI Literacy",
    status: "In Force",
    summary:
      "Bans on unacceptable-risk practices (Article 5—such as social scoring and subliminal manipulation) and mandatory staff AI literacy duties (Article 4) entered into force.",
  },
  {
    date: "2 Aug 2025",
    title: "GPAI Model Rules & Governance Bodies",
    status: "In Force",
    summary:
      "Obligations for General-Purpose AI (GPAI) model providers, EU AI Office governance structures, and national authority designations took effect.",
  },
  {
    date: "2 Aug 2026",
    title: "Active Enforcement, GPAI Fines & Article 50 Transparency",
    status: "Active Enforcement",
    summary:
      "The European AI Office and national regulators gain full investigative and fining powers. Article 50 transparency rules (AI interaction notices, deepfake labelling, and machine-readable watermarking) become enforceable (legacy pre-Aug 2026 systems granted until 2 Dec 2026 for specific marking duties).",
  },
  {
    date: "2 Dec 2027",
    title: "Annex III High-Risk Standalone AI Systems",
    status: "Upcoming",
    summary:
      "Compliance deadline (adjusted under the Digital Omnibus on AI, Regulation (EU) 2026/1744) for high-risk systems in recruitment, credit scoring, education, and essential services.",
  },
  {
    date: "2 Aug 2028",
    title: "Annex I High-Risk Embedded Products",
    status: "Upcoming",
    summary:
      "Extended deadline for AI components embedded within regulated physical safety products such as medical devices, machinery, and toys.",
  },
];

export const EU_AI_ACT_PENALTIES: EuAiActPenaltyTier[] = [
  {
    tier: "Tier 1",
    scope: "Prohibited AI Practices (Article 5)",
    maxFine: "€35 Million",
    turnoverCap: "7% Global Turnover",
    examples: "Subliminal manipulation, social scoring, or prohibited biometric surveillance.",
  },
  {
    tier: "Tier 2",
    scope: "GPAI, High-Risk & Transparency (Article 50)",
    maxFine: "€15 Million",
    turnoverCap: "3% Global Turnover",
    examples: "Breaching GPAI governance duties, systemic-risk testing gaps, or missing AI transparency disclosures.",
  },
  {
    tier: "Tier 3",
    scope: "Incorrect or Misleading Information",
    maxFine: "€7.5 Million",
    turnoverCap: "1% Global Turnover",
    examples: "Supplying incomplete or misleading compliance documentation to notified bodies or national regulators.",
  },
];

export const UK_GOVERNANCE_PILLARS: UkGovernancePillar[] = [
  {
    id: "sector-regulators",
    institution: "UK Cross-Sector Framework",
    title: "Pro-Innovation, Principle-Led Regulation",
    badge: "No Single AI Act",
    summary:
      "Rather than one rigid statute, the UK empowers existing regulators (ICO, CMA, FCA) around five core principles—safety, transparency, fairness, accountability, and contestability—paired with regulatory sandboxes and AI Growth Labs.",
    keyControls: [
      "Sector-specific accountability enforced by established statutory regulators",
      "Controlled sandboxes for validating novel AI services safely",
    ],
  },
  {
    id: "ncsc",
    institution: "National Cyber Security Centre (NCSC)",
    title: "Guidelines for Secure AI System Development",
    badge: "Cyber Resilience",
    summary:
      "Developed with CISA and international partners, NCSC guidance embeds security across secure design, development, deployment, and operations—warning that AI acts as a force multiplier for exploiting legacy software vulnerabilities.",
    keyControls: [
      "Harden baseline web headers, TLS, and CVE patching before AI integration",
      "Apply threat modelling and supply-chain verification across models and plugins",
    ],
  },
  {
    id: "aisi",
    institution: "UK AI Security Institute (AISI)",
    title: "Frontier Model & Systemic Risk Evaluation",
    badge: "Model Assurance",
    summary:
      "Conducts rigorous pre- and post-deployment safety testing on advanced foundational models to uncover severe capability, autonomy, and cyber-offence risks.",
    keyControls: [
      "Independent red-teaming and capability benchmarks on frontier models",
      "Continuous monitoring for emergent agentic failure modes",
    ],
  },
  {
    id: "ico",
    institution: "Information Commissioner's Office (ICO)",
    title: "UK GDPR, Data (Use & Access) Act & AI Code",
    badge: "Privacy & ADM",
    summary:
      "Enforces lawful bases for training and inference data, automated decision-making (ADM) safeguards under reformed UK GDPR rules, generative/agentic AI privacy duties, and a statutory Code of Practice on AI & ADM.",
    keyControls: [
      "Transparent privacy notices (UK GDPR Art. 13/14) and PECR cookie parity",
      "Human review and contestability for automated decisions affecting individuals",
    ],
  },
];

export const OWASP_LLM_RISKS: OwaspAiRisk[] = [
  {
    code: "LLM01",
    title: "Prompt Injection",
    severity: "Critical",
    risk: "Untrusted user or retrieved inputs override system instructions and hijack model behaviour.",
    mitigation: "Separate system/user channels, validate tool arguments deterministically, and isolate untrusted context.",
  },
  {
    code: "LLM02",
    title: "Sensitive Information Disclosure",
    severity: "Critical",
    risk: "Confidential business data, credentials, or PII leaks through model completions.",
    mitigation: "Apply input/output PII redaction, tenant-isolated retrieval, and strict data-retention controls.",
  },
  {
    code: "LLM03",
    title: "Excessive Agency",
    severity: "Critical",
    risk: "Models granted broad tool permissions execute destructive or unauthorised downstream actions.",
    mitigation: "Enforce least-privilege tool scopes and mandatory Human-in-the-Loop gates for state-changing actions.",
  },
  {
    code: "LLM04",
    title: "Supply Chain Vulnerabilities",
    severity: "High",
    risk: "Compromised model weights, third-party datasets, plugins, or external skill registries.",
    mitigation: "Pin vetted artefacts, verify provenance/SBOMs, and audit third-party MCP servers and packages.",
  },
  {
    code: "LLM05",
    title: "Data & Model Poisoning",
    severity: "High",
    risk: "Tampered training sets or RAG knowledge stores introduce subtle backdoors or bias.",
    mitigation: "Authenticate knowledge ingestion pipelines and maintain golden evaluation regression suites.",
  },
  {
    code: "LLM06",
    title: "Unbounded Consumption",
    severity: "High",
    risk: "Runaway context windows, recursive agent loops, or token abuse cause service degradation or cost spikes.",
    mitigation: "Set hard rate limits, max iteration budgets, and per-tenant token quotas.",
  },
  {
    code: "LLM07",
    title: "Misinformation",
    severity: "High",
    risk: "Confident fabricated outputs (hallucinations) propagate unverified into decisions or code.",
    mitigation: "Ground outputs with retrieval citations, automated verification checks, and human sign-off.",
  },
  {
    code: "LLM08",
    title: "Hidden Context Exposure",
    severity: "High",
    risk: "System prompts, retrieved RAG chunks, conversation memory, or internal tool schemas leak to users.",
    mitigation: "Never place secrets inside system prompts and filter raw internal metadata before rendering.",
  },
  {
    code: "LLM09",
    title: "Vector & Embedding Weaknesses",
    severity: "High",
    risk: "Missing access controls in vector databases allow cross-tenant retrieval or inversion attacks.",
    mitigation: "Enforce document-level ACL filtering prior to vector similarity retrieval.",
  },
  {
    code: "LLM10",
    title: "Improper Output Handling",
    severity: "Critical",
    risk: "Passing raw LLM output unescaped into DOM, SQL, or shell interpreters enables XSS, SQLi, or SSRF.",
    mitigation: "Treat all model output as untrusted input—sanitise, schema-validate, and enforce nonce-based CSP.",
  },
];

export const OWASP_AGENTIC_THREATS: OwaspAiRisk[] = [
  {
    code: "ASI01",
    title: "Agent Goal Hijack",
    severity: "Critical",
    risk: "Indirect prompt injection in emails, web pages, or tickets silently redirects an autonomous agent's objective.",
    mitigation: "Lock goal boundaries outside untrusted data feeds and require approval before objective pivots.",
  },
  {
    code: "ASI02",
    title: "Tool Misuse & Exploitation",
    severity: "Critical",
    risk: "Legitimate agent tools (file write, SQL query, API callers) are tricked into destructive operations.",
    mitigation: "Use narrow, parameter-validated tool schemas rather than open shell or raw database access.",
  },
  {
    code: "ASI03",
    title: "Identity & Privilege Abuse",
    severity: "Critical",
    risk: "Agents inherit broad human or service credentials, enabling lateral movement across enterprise systems.",
    mitigation: "Issue scoped, short-lived delegated tokens bound to the minimum permissions per task.",
  },
  {
    code: "ASI04",
    title: "Agentic Supply Chain Vulnerabilities",
    severity: "High",
    risk: "Malicious external agent plugins, unvetted skills, or compromised multi-agent dependencies.",
    mitigation: "Maintain an internal allowlist of signed skills and inspect third-party agent manifests.",
  },
  {
    code: "ASI05",
    title: "Unexpected Code Execution (RCE)",
    severity: "Critical",
    risk: "Agents interpret untrusted text as executable code outside hardened sandboxes.",
    mitigation: "Execute agent-generated code exclusively inside ephemeral, network-isolated containers.",
  },
  {
    code: "ASI06",
    title: "Memory & Context Poisoning",
    severity: "High",
    risk: "Attackers plant malicious instructions inside long-term episodic or vector memory stores.",
    mitigation: "Validate, scope, and expire persistent agent memory with provenance tracking.",
  },
  {
    code: "ASI07",
    title: "Insecure Inter-Agent Communication",
    severity: "High",
    risk: "Multi-agent swarms pass unauthenticated or unencrypted messages, enabling spoofing.",
    mitigation: "Enforce mutual authentication, schema contracts, and audit logging between agent nodes.",
  },
  {
    code: "ASI08",
    title: "Cascading Failures",
    severity: "High",
    risk: "A single hallucination or corrupted tool response propagates rapidly across connected sub-agents.",
    mitigation: "Insert circuit breakers, deterministic stage gates, and escalation triggers between agent steps.",
  },
];

export const GOVERNANCE_FRAMEWORKS: GovernanceFramework[] = [
  {
    id: "nist-ai-rmf",
    name: "NIST AI RMF & AI 600-1",
    nature: "Voluntary Technical Blueprint",
    pillars: [
      "Govern: Assign clear organisational accountability and AI risk culture",
      "Map: Contextualise system purpose, data flows, and downstream impact",
      "Measure: Benchmark risks with quantitative evals and red-teaming",
      "Manage: Prioritise and allocate engineering controls to mitigate harm",
    ],
    roleInStack:
      "Used by engineering and security teams as the operational blueprint to identify, measure, and remediate technical LLM and agentic risks (complemented by the NIST AI 600-1 Generative AI Profile).",
  },
  {
    id: "iso-42001",
    name: "ISO/IEC 42001 (AIMS)",
    nature: "Certifiable International Standard",
    pillars: [
      "Formal AI Management System (AIMS) policies and documented scope",
      "Explicit roles, Human-in-the-Loop RACI, and authority boundaries",
      "Structured risk-treatment plans and continuous impact assessments",
      "Internal audit trails and independent third-party certification",
    ],
    roleInStack:
      "Functions alongside ISO/IEC 27001 to give enterprise buyers, boards, and regulators auditable, third-party certifiable proof of responsible AI governance.",
  },
];

export const COMPLIANCE_TOOL_MATRIX: ComplianceToolMapping[] = [
  {
    name: "AEO & LLM Scanner",
    href: "/aeo-scanner",
    badge: "AI TRANSPARENCY",
    frameworks: ["EU AI Act Art. 50", "AI Crawler Governance", "Structured Entity Control"],
    whatItVerifies:
      "Inspects llms.txt directives, JSON-LD entity graphs, and AI crawler policies (GPTBot, ClaudeBot, PerplexityBot) to govern how AI platforms index and represent your organisation.",
    ctaLabel: "Audit AI Readiness",
  },
  {
    name: "Website Health Audit",
    href: "/health-check",
    badge: "GDPR & PECR",
    frameworks: ["UK / EU GDPR Art. 13/14", "PECR", "Google Consent Mode v2"],
    whatItVerifies:
      "Audits Cookie Consent banners (CMPs, Reject All parity, prior script blocking), mandatory legal pages (Privacy, Cookie, Terms, AUP), contact-form protections, and WCAG DOM structure.",
    ctaLabel: "Run Compliance Audit",
  },
  {
    name: "Vulnerability Check",
    href: "/vulnerability-check",
    badge: "NCSC • NVD",
    frameworks: ["NCSC Guidelines", "NCSC Cyber Essentials", "EU AI Act Cybersecurity"],
    whatItVerifies:
      "Checks cryptographic nonce CSP, HSTS, X-Frame-Options, TLS hygiene, server fingerprinting, and cross-references exposures against MITRE CVE and NIST NVD baselines.",
    ctaLabel: "Check Vulnerabilities",
  },
  {
    name: "Top 10 CVE Tracker",
    href: "/cve-tracker",
    badge: "LIVE FEED",
    frameworks: ["CISA KEV", "Supply-Chain Patching", "NCSC Threat Intel"],
    whatItVerifies:
      "Tracks the latest live CVE disclosures, CVSS severity ratings, active zero-day advisories, and patch remediation guidance so AI-accelerated exploits do not catch teams unpatched.",
    ctaLabel: "View Live CVE Feed",
  },
  {
    name: "OWASP Top 10 Audit",
    href: "/owasp-check",
    badge: "OWASP 2026",
    frameworks: ["OWASP 2026 Baseline", "ISO 27001 / 42001", "Telemetry A09"],
    whatItVerifies:
      "Evaluates web applications against 2026 OWASP risks—including CORS misconfigurations, injection boundaries, security headers, and automated CSP violation reporting endpoints.",
    ctaLabel: "Run OWASP Audit",
  },
  {
    name: "Email Phishing Analysis",
    href: "/email-analysis",
    badge: "PHISHING DEFENCE",
    frameworks: ["AI Social-Engineering Defence", "SPF / DKIM / DMARC", "NCSC"],
    whatItVerifies:
      "Strips .msg and .eml files client-side to inspect raw headers, sender spoofing, authentication records, and malicious links—countering AI-crafted phishing campaigns.",
    ctaLabel: "Inspect Email Threats",
  },
  {
    name: "The AI-Augmented SDLC",
    href: "/book",
    badge: "BOOK & SDLC",
    frameworks: ["Human-in-the-Loop RACI", "Stage Gates", "SDLC Governance"],
    whatItVerifies:
      "Guides developers and engineering leads through 12 unified SDLC stages—embedding specification-driven checks, secure code review, and legal/IP governance before shipping.",
    ctaLabel: "Explore the Book",
  },
];

export const READINESS_CHECKLIST: ReadinessCheckItem[] = [
  {
    id: "inventory",
    category: "Shadow AI",
    control: "Maintain a live inventory of approved AI tools, browser extensions, and IDE plugins across staff.",
    reference: "Shadow AI Visibility • ISO 42001",
  },
  {
    id: "sanctioned-ai",
    category: "Enablement",
    control: "Provide a sanctioned, tenant-isolated enterprise AI environment with zero training on corporate inputs.",
    reference: "UK GDPR • Enterprise DLP",
  },
  {
    id: "art50-transparency",
    category: "EU AI Act",
    control: "Disclose AI interactions, synthetic media, and automated workflows clearly under Article 50 duties.",
    reference: "EU AI Act Art. 50 (Aug 2026)",
  },
  {
    id: "gdpr-pecr",
    category: "Privacy",
    control: "Verify UK GDPR privacy notices, PECR Reject-All cookie parity, and Google Consent Mode v2 signals.",
    reference: "ICO • UK GDPR / PECR",
  },
  {
    id: "owasp-llm",
    category: "AppSec",
    control: "Protect LLM and RAG pipelines against prompt injection, hidden context leakage, and unescaped output.",
    reference: "OWASP LLM01 / LLM08 / LLM10",
  },
  {
    id: "agent-guardrails",
    category: "Agentic AI",
    control: "Restrict autonomous agents with least-privilege tokens, sandboxed execution, and human approval gates.",
    reference: "OWASP ASI01–ASI05 • NCSC",
  },
  {
    id: "baseline-hardening",
    category: "Infrastructure",
    control: "Enforce nonce-based CSP, HSTS, CORS restrictions, and continuous CVE/OWASP vulnerability monitoring.",
    reference: "NCSC Cyber Essentials • NIST NVD",
  },
  {
    id: "hitl-raci",
    category: "Governance",
    control: "Assign named human accountability (RACI) and stage-gate sign-off for every AI-assisted production release.",
    reference: "NIST AI RMF • ISO/IEC 42001",
  },
];
