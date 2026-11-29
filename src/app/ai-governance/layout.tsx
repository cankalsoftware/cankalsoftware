import type { Metadata } from "next";
import { headers } from "next/headers";

export const metadata: Metadata = {
  title: "AI Security, Regulation & Governance Report (2026) | EU AI Act & UK NCSC",
  description:
    "2026 executive report on workplace Shadow AI risks, EU AI Act enforcement, UK NCSC & ICO governance, OWASP LLM & Agentic AI threats, NIST AI RMF, ISO 42001, and Cankal Software's live security compliance tools.",
  keywords: [
    "AI Security Governance Report 2026",
    "EU AI Act Compliance 2026",
    "EU AI Act Article 50 Transparency",
    "UK NCSC Secure AI Guidelines",
    "ICO AI Governance UK GDPR",
    "Shadow AI Risks Enterprise",
    "OWASP Top 10 LLM 2026",
    "OWASP Agentic AI Security",
    "ISO 42001 AI Management System",
    "NIST AI RMF",
    "Cankal Software AI Governance",
  ],
  alternates: {
    canonical: "https://cankalsoftware.com/ai-governance",
  },
  openGraph: {
    title: "AI Security, Regulation & Governance Report (2026) | Cankal Software",
    description:
      "Navigate EU AI Act enforcement, UK NCSC/ICO guidance, Shadow AI security, OWASP LLM & Agentic threats, and verify compliance with Cankal Software's diagnostic suite.",
    url: "https://cankalsoftware.com/ai-governance",
    type: "article",
    locale: "en_GB",
    images: [
      {
        url: "/cankalsoftware-neon-logo.png",
        width: 1200,
        height: 630,
        alt: "AI Security, Regulation & Governance Report 2026 - Cankal Software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Security, Regulation & Governance Report (2026) | Cankal Software",
    description:
      "Executive guide to EU AI Act enforcement, UK NCSC/ICO governance, Shadow AI risks, OWASP LLM/Agentic threats, and live security compliance tools.",
    images: ["/cankalsoftware-neon-logo.png"],
    creator: "@alicankal",
  },
};

const aiGovernanceJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://cankalsoftware.com/ai-governance#report",
      headline: "AI Security, Regulation & Governance Report (2026)",
      description:
        "Comprehensive 2026 analysis of EU AI Act enforcement timelines, UK NCSC/AISI/ICO AI governance, workplace Shadow AI exposure, OWASP LLM & Agentic AI threats, NIST AI RMF, ISO/IEC 42001, and practical security compliance tools.",
      url: "https://cankalsoftware.com/ai-governance",
      inLanguage: "en-GB",
      author: {
        "@type": "Person",
        "@id": "https://alicankal.com/#person",
        name: "Ali Cankal",
        url: "https://alicankal.com",
      },
      publisher: {
        "@type": "Organization",
        "@id": "https://cankalsoftware.com/#organization",
        name: "Cankal Software and IT Consultancy Ltd.",
        url: "https://cankalsoftware.com",
      },
      about: [
        "EU AI Act",
        "UK AI Governance",
        "Shadow AI Security",
        "OWASP Top 10 for LLM Applications",
        "Agentic AI Security",
        "NIST AI RMF",
        "ISO/IEC 42001",
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://cankalsoftware.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "AI Security & Governance Report",
          item: "https://cankalsoftware.com/ai-governance",
        },
      ],
    },
  ],
};

export default async function AiGovernanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <>
      <script
        type="application/ld+json"
        nonce={nonce}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aiGovernanceJsonLd) }}
      />
      {children}
    </>
  );
}
