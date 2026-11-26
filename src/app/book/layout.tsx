import type { Metadata } from "next";
import { headers } from "next/headers";

export const metadata: Metadata = {
  title: "The AI-Augmented SDLC Book | Table of Contents & Companion Hub",
  description:
    "Explore the Table of Contents for The AI-Augmented SDLC: From Classical Foundations to Agentic Software Delivery by Ali Cankal (MSc). Featuring the 12-stage ACT + Contrast loop and dual living case studies (WalnutIQ & pinarlik.com).",
  keywords: [
    "The AI-Augmented SDLC",
    "Agentic Software Delivery",
    "Software Development Lifecycle Book",
    "SDLC Book",
    "ACT Contrast Teaching Loop",
    "Specification-Driven Development",
    "Context Engineering",
    "Google Antigravity",
    "WalnutIQ Case Study",
    "Ali Cankal",
    "Cankal Software",
  ],
  alternates: {
    canonical: "https://cankalsoftware.com/book",
  },
  openGraph: {
    title: "The AI-Augmented SDLC | Book & Table of Contents",
    description:
      "From classical software engineering foundations to AI-augmented and agentic delivery across 12 unified SDLC stages, dual living case studies, and strict governance.",
    url: "https://cankalsoftware.com/book",
    type: "book",
    locale: "en_GB",
    images: [
      {
        url: "/book-front-cover.jpg",
        width: 686,
        height: 1024,
        alt: "The AI-Augmented SDLC Book Cover by Ali Cankal - Cankal Software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The AI-Augmented SDLC by Ali Cankal (MSc)",
    description:
      "Table of Contents & Companion Hub: bridging classical SDLC discipline with AI-augmented and agentic software delivery.",
    images: ["/book-front-cover.jpg"],
    creator: "@alicankal",
  },
};

const bookJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Book",
      "@id": "https://cankalsoftware.com/book#book",
      name: "The AI-Augmented SDLC: From Classical Foundations to Agentic Software Delivery",
      inLanguage: "en-GB",
      url: "https://cankalsoftware.com/book",
      description:
        "Explain and implement the evolution of the Software Development Life Cycle (SDLC) from its classical foundations to AI-augmented and agentic delivery without breaking or diluting the core engineering logic of each stage.",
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
        "Software Development Life Cycle",
        "AI-Augmented Software Engineering",
        "Agentic Software Delivery",
        "Context Engineering",
        "Specification-Driven Development",
        "AI Governance",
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
          name: "The AI-Augmented SDLC Book",
          item: "https://cankalsoftware.com/book",
        },
      ],
    },
  ],
};

export default async function BookLayout({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookJsonLd) }}
      />
      {children}
    </>
  );
}
