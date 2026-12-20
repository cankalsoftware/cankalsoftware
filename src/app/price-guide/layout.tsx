import type { Metadata } from "next";
import { headers } from "next/headers";

export const metadata: Metadata = {
  title: "Price Guide | IT Support, Web Engineering & AI Consultancy Rates",
  description:
    "Transparent UK pricing for B2C personal IT support, 1-to-1 AI coaching, B2B SME IT support, fixed-price web & AEO/GEO packages, AI automation, managed retainers, and cloud hosting in Milngavie, Bearsden (G61/G62), Greater Glasgow, and UK-wide.",
  keywords: [
    "Cankal Software Price Guide",
    "IT Support Rates Milngavie",
    "IT Support Bearsden G61 G62",
    "Glasgow SME IT Support Pricing",
    "AI Consulting Rates UK",
    "Web Development AEO GEO Pricing UK",
    "Managed IT Retainer Glasgow",
    "Private Cloud VPS Hosting UK",
  ],
  alternates: {
    canonical: "https://cankalsoftware.com/price-guide",
  },
  openGraph: {
    title: "Price Guide | Cankal Software & IT Consultancy Ltd.",
    description:
      "Clear UK rates for personal tech support & AI coaching (B2C), SME IT & network deployments, fixed-price web/AEO/GEO packages, AI automation, and managed retainers (B2B).",
    url: "https://cankalsoftware.com/price-guide",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Price Guide | Cankal Software & IT Consultancy Ltd.",
    description:
      "Transparent UK pricing for B2C tech support, B2B SME IT, web engineering, AI automation, and managed cloud hosting.",
  },
};

const priceGuideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://cankalsoftware.com/price-guide#services",
      name: "Cankal Software & IT Consultancy — Master Rate Card & Service Guide",
      description:
        "Transparent UK pricing for personal tech support (B2C), SME IT support, web engineering, AEO/GEO optimisation, AI automation, office networks, managed retainers, and cloud hosting. All commercial B2B prices are exclusive of VAT (where applicable).",
      provider: {
        "@type": "Organization",
        "@id": "https://cankalsoftware.com/#organization",
        name: "Cankal Software and IT Consultancy Ltd.",
        url: "https://cankalsoftware.com",
      },
      areaServed: [
        { "@type": "City", name: "Milngavie" },
        { "@type": "City", name: "Bearsden" },
        { "@type": "City", name: "Glasgow" },
        { "@type": "Country", name: "United Kingdom" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "IT Support, Web Engineering & AI Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Remote Quick-Fix & Setup (B2C)" },
            price: "45",
            priceCurrency: "GBP",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "1-to-1 AI & Tech Coaching (B2C)" },
            price: "55",
            priceCurrency: "GBP",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "On-Site Home Visit G61/G62 (B2C)" },
            price: "65",
            priceCurrency: "GBP",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Ad-Hoc Remote Business IT (B2B)" },
            price: "75",
            priceCurrency: "GBP",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "On-Site Office IT & Network (B2B)" },
            price: "90",
            priceCurrency: "GBP",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "AI & Web/AEO Consulting (B2B)" },
            price: "110",
            priceCurrency: "GBP",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Senior Software Architecture (B2B)" },
            price: "120",
            priceCurrency: "GBP",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Specialist AI & Integration (B2B)" },
            price: "150",
            priceCurrency: "GBP",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "5-Hour SME Support Pack" },
            price: "395",
            priceCurrency: "GBP",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "10-Hour Senior Engineering & Consulting Block" },
            price: "1100",
            priceCurrency: "GBP",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "SME Foundation Web" },
            price: "1450",
            priceCurrency: "GBP",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Growth & AI-Ready Web Engine" },
            price: "2850",
            priceCurrency: "GBP",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Custom Web App & Client Portal" },
            price: "4950",
            priceCurrency: "GBP",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "AI Readiness & Workflow Audit" },
            price: "750",
            priceCurrency: "GBP",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Custom AI Workflow Automation" },
            price: "1850",
            priceCurrency: "GBP",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Essential SME IT Retainer (Monthly)" },
            price: "295",
            priceCurrency: "GBP",
          },
        ],
      },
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
          name: "Price Guide",
          item: "https://cankalsoftware.com/price-guide",
        },
      ],
    },
  ],
};

export default async function PriceGuideLayout({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(priceGuideJsonLd) }}
      />
      {children}
    </>
  );
}
