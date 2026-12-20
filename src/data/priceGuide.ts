export interface HourlyRateTier {
  id: string;
  tier: string;
  standardRate: string;
  scope: string;
  highlight?: boolean;
}

export interface PrepaidHourPack {
  id: string;
  name: string;
  price: string;
  effectiveRate: string;
  audience: string;
  description: string;
}

export interface WebPackage {
  id: string;
  name: string;
  startingPrice: string;
  ongoingCare: string;
  deliverables: string;
  featured?: boolean;
}

export interface AiPackage {
  id: string;
  name: string;
  startingPrice: string;
  priceNote: string;
  optionalRetainer: string;
  deliverables: string;
}

export interface NetworkPackage {
  id: string;
  name: string;
  startingPrice: string;
  priceNote: string;
  deliverables: string;
}

export interface ManagedRetainer {
  id: string;
  name: string;
  price: string;
  priceNote?: string;
  description: string;
  highlights: string[];
}

export interface CloudHostingPlan {
  id: string;
  name: string;
  price: string;
  description: string;
  highlights: string[];
}

export const PRICE_GUIDE_META = {
  title: "Master Rate Card & Service Guide",
  subtitle:
    "Transparent, jargon-free UK pricing for personal tech support, home offices, sole traders (B2C), and growing SMEs & enterprises (B2B).",
  vatNotice:
    "All commercial B2B prices are exclusive of VAT (where applicable). Rates valid for UK remote delivery and on-site engineering in Milngavie, Bearsden (G61/G62), and Greater Glasgow.",
} as const;

export const HOURLY_B2C_RATES: HourlyRateTier[] = [
  {
    id: "b2c-remote-quick-fix",
    tier: "Remote Quick-Fix & Setup",
    standardRate: "£45 / hr",
    scope:
      "Laptop tune-ups, printer/email issues, cloud backups, security & scam checks (billed in 30-min increments after the first 30 mins).",
  },
  {
    id: "b2c-ai-coaching",
    tier: "1-to-1 AI & Tech Coaching",
    standardRate: "£55 / hr",
    scope:
      "Jargon-free guidance on using ChatGPT, Gemini, and everyday AI tools safely for productivity or career upskilling.",
    highlight: true,
  },
  {
    id: "b2c-onsite-home",
    tier: "On-Site Home Visit (G61/G62)",
    standardRate: "£65 / hr",
    scope:
      "£0 local call-out fee in Milngavie & Bearsden. Home Wi-Fi dead-zones, new PC/Mac setup, router & smart device fixes.",
  },
];

export const HOURLY_B2B_RATES: HourlyRateTier[] = [
  {
    id: "b2b-remote-it",
    tier: "Ad-Hoc Remote Business IT",
    standardRate: "£75 / hr",
    scope:
      "Remote troubleshooting, Microsoft 365 / Google Workspace admin, user onboarding, and software support.",
  },
  {
    id: "b2b-onsite-office",
    tier: "On-Site Office IT & Network",
    standardRate: "£90 / hr",
    scope:
      "£0 call-out fee in G61/G62 (standard travel applies outside Greater Glasgow; urgent out-of-area call-outs up to £125/hr). Covers office Wi-Fi, VLANs, NAS/backups, and hardware maintenance.",
  },
  {
    id: "b2b-ai-web-aeo",
    tier: "AI & Web/AEO Consulting",
    standardRate: "£110 / hr",
    scope:
      "Business workflow automation scoping, website speed/AEO audits, and digital growth advisory.",
    highlight: true,
  },
  {
    id: "b2b-senior-architecture",
    tier: "Senior Software Architecture",
    standardRate: "£120 / hr",
    scope:
      "Bespoke web application engineering, database architecture, and custom backend development.",
  },
  {
    id: "b2b-specialist-ai",
    tier: "Specialist AI & Integration",
    standardRate: "£150 / hr",
    scope:
      "Custom LLM pipelines, computer vision engineering, and complex multi-system API integrations.",
  },
];

export const PREPAID_HOUR_PACKS: PrepaidHourPack[] = [
  {
    id: "pack-5h-sme",
    name: "5-Hour SME Support Pack",
    price: "£395",
    effectiveRate: "£79/hr effective rate",
    audience: "B2B / SME",
    description:
      "Flexible prepaid remote or on-site support hours with no expiry date.",
  },
  {
    id: "pack-10h-senior",
    name: "10-Hour Senior Engineering & Consulting Block",
    price: "£1,100",
    effectiveRate: "£110/hr effective rate",
    audience: "B2B / Engineering",
    description:
      "Prepaid senior architecture, AI workflow, or full-stack engineering block with no expiry date.",
  },
];

export const WEB_PACKAGES: WebPackage[] = [
  {
    id: "web-sme-foundation",
    name: "SME Foundation Web",
    startingPrice: "From £1,450",
    ongoingCare: "£45 / mo",
    deliverables:
      "5–7 page modern, mobile-first website, core local SEO, Google Business Profile alignment, SSL, and managed cloud hosting.",
  },
  {
    id: "web-growth-ai",
    name: "Growth & AI-Ready Web Engine",
    startingPrice: "From £2,850",
    ongoingCare: "£95 / mo",
    deliverables:
      "Up to 15 pages, bespoke UI, Answer Engine Optimisation (AEO) & Generative Engine Optimisation (GEO) schema for ChatGPT/Perplexity/Gemini, lead funnels, and CRM/email webhooks.",
    featured: true,
  },
  {
    id: "web-custom-app",
    name: "Custom Web App & Client Portal",
    startingPrice: "From £4,950+",
    ongoingCare: "£185 / mo",
    deliverables:
      "Full custom web application, user authentication, database dashboards, multi-location GEO pages, API integrations, and isolated VPS infrastructure.",
  },
];

export const AI_PACKAGES: AiPackage[] = [
  {
    id: "ai-readiness-audit",
    name: "AI Readiness & Workflow Audit",
    startingPrice: "£750",
    priceNote: "one-off",
    optionalRetainer: "Credited if signed within 30 days",
    deliverables:
      "1-week operational review identifying high-cost manual bottlenecks, data-privacy/GDPR checks, and a prioritised automation roadmap.",
  },
  {
    id: "ai-workflow-automation",
    name: "Custom AI Workflow Automation",
    startingPrice: "From £1,850",
    priceNote: "project",
    optionalRetainer: "£250 / mo (monitoring & API upkeep)",
    deliverables:
      "End-to-end deployment of 2 custom automations (e.g., invoice extraction to accounting tools, automated lead triage, or internal knowledge-base assistant).",
  },
];

export const NETWORK_PACKAGES: NetworkPackage[] = [
  {
    id: "office-network-setup",
    name: "Office Network Setup & Audit",
    startingPrice: "£950 – £1,650",
    priceNote: "one-off",
    deliverables:
      "Complete small-to-medium office deployment (up to 15 nodes): commercial router, managed switch, multi-AP Wi-Fi with guest/staff VLANs, firewall, NAS/printer setup, and network documentation.",
  },
];

export const MANAGED_RETAINERS: ManagedRetainer[] = [
  {
    id: "retainer-essential-sme",
    name: "Essential SME IT Retainer",
    price: "£295 / month",
    priceNote: "Up to 5 devices (+£25/additional device)",
    description:
      "Proactive remote monitoring, automated OS/security patching, DNS threat filtering, and up to 3 support hours/month.",
    highlights: [
      "Up to 5 devices (+£25/additional device)",
      "Proactive remote monitoring & OS/security patching",
      "DNS threat filtering",
      "Up to 3 support hours/month",
    ],
  },
  {
    id: "retainer-complete-business",
    name: "Complete Business Care Retainer",
    price: "£650 – £1,200 / month",
    priceNote: "approx. £55–£75/user",
    description:
      "Unlimited remote helpdesk support, router/firewall upkeep, automated daily cloud backups, monthly health reporting, and prioritised response SLA.",
    highlights: [
      "Unlimited remote helpdesk support",
      "Router/firewall upkeep",
      "Automated daily cloud backups",
      "Monthly health reporting & prioritised response SLA",
    ],
  },
  {
    id: "retainer-fractional-ai",
    name: "Fractional AI & Automation Retainer",
    price: "£950 – £1,850 / month",
    priceNote: "10–20 dedicated hours/month",
    description:
      "Continuous workflow automation, system integrations, staff AI training, and quarterly technology reviews.",
    highlights: [
      "10 to 20 dedicated hours/month",
      "Continuous workflow automation & integrations",
      "Staff AI training",
      "Quarterly technology reviews",
    ],
  },
];

export const CLOUD_HOSTING_PLANS: CloudHostingPlan[] = [
  {
    id: "cloud-business-fast",
    name: "Business Fast Cloud Hosting",
    price: "£25 – £45 / month",
    description:
      "High-speed NVMe SSD storage, HTTP/3, free SSL, weekly snapshots, DDoS mitigation, and managed core updates.",
    highlights: [
      "High-speed NVMe SSD storage & HTTP/3",
      "Free SSL & weekly snapshots",
      "DDoS mitigation",
      "Managed core updates",
    ],
  },
  {
    id: "cloud-private-vps",
    name: "Secure Private Cloud VPS",
    price: "£85 – £175 / month",
    description:
      "Dedicated CPU/RAM resources, hardened Linux environment, isolated container/server architecture, daily automated backups, dedicated static IP, and 24/7 uptime monitoring.",
    highlights: [
      "Dedicated CPU/RAM & static IP",
      "Hardened Linux & isolated container architecture",
      "Daily automated backups",
      "24/7 uptime monitoring",
    ],
  },
];
