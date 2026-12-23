import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";
import { MetaPixel } from "@/components/MetaPixel";
import { GoogleAnalytics } from "@next/third-parties/google";
import { RecaptchaProvider } from "@/components/RecaptchaProvider";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { PageViewTracker } from "@/components/PageViewTracker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cankalsoftware.com"),
  applicationName: "CankalSoftware",
  alternates: {
    canonical: "https://cankalsoftware.com",
  },
  title: {
    default: "CankalSoftware (Cankal Software) | AI, Cybersecurity & Web Engineering",
    template: "%s | CankalSoftware",
  },
  description:
    "CankalSoftware (Cankal Software and IT Consultancy Ltd.) is a UK-based AI transformation, cybersecurity governance, computer vision, and SaaS web engineering consultancy founded by Ali Cankal.",
  keywords: [
    "CankalSoftware",
    "cankalsoftware",
    "cankalsoftware.com",
    "Cankal Software",
    "Cankal Software and IT Consultancy Ltd.",
    "Ali Cankal",
    "AI Security & Governance",
    "EU AI Act",
    "Software Development",
    "AI Transformation",
    "Artificial Intelligence",
    "Machine Learning",
    "Computer Vision",
    "SaaS Development",
    "Web Development",
    "IT Consultancy",
    "Next.js",
    "UK IT Company",
    "Firevision",
    "Evacuation App",
  ],
  authors: [{ name: "Ali Cankal", url: "https://alicankal.com" }],
  creator: "Ali Cankal",
  publisher: "Cankal Software and IT Consultancy Ltd.",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://cankalsoftware.com",
    title: "CankalSoftware (Cankal Software) | AI, Cybersecurity & Web Engineering",
    description:
      "CankalSoftware (Cankal Software and IT Consultancy Ltd.) delivers enterprise AI transformation, AI security & governance audits, computer vision, and bespoke SaaS web engineering.",
    siteName: "CankalSoftware",
    images: [
      {
        url: "/cankalsoftware-neon-logo.png",
        width: 1200,
        height: 630,
        alt: "CankalSoftware (Cankal Software) - AI, Cybersecurity & Web Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CankalSoftware (Cankal Software) | AI, Cybersecurity & Web Engineering",
    description:
      "CankalSoftware (Cankal Software and IT Consultancy Ltd.) — AI transformation, cybersecurity governance, computer vision, and SaaS web engineering.",
    images: ["/cankalsoftware-neon-logo.png"],
    creator: "@alicankal",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "GB",
    "geo.placename": "United Kingdom",
    "geo.position": "55.3781;-3.4360",
    ICBM: "55.3781, -3.4360",
    "format-detection": "telephone=no",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://cankalsoftware.com/#organization",
      name: "CankalSoftware",
      legalName: "Cankal Software and IT Consultancy Ltd.",
      alternateName: [
        "CankalSoftware",
        "cankalsoftware",
        "Cankal Software",
        "cankalsoftware.com",
        "Cankal Software and IT Consultancy Ltd.",
      ],
      brand: {
        "@type": "Brand",
        name: "CankalSoftware",
        alternateName: "Cankal Software",
        url: "https://cankalsoftware.com",
        logo: "https://cankalsoftware.com/icon.png",
      },
      url: "https://cankalsoftware.com",
      logo: "https://cankalsoftware.com/icon.png",
      image: "https://cankalsoftware.com/cankalsoftware-neon-logo.png",
      description:
        "CankalSoftware (Cankal Software and IT Consultancy Ltd.) is a UK-based technology consultancy specialising in AI transformation, AI security & governance, Machine Learning, Computer Vision, and full-stack web applications.",
      founder: {
        "@type": "Person",
        "@id": "https://alicankal.com/#person",
        name: "Ali Cankal",
        url: "https://alicankal.com",
        jobTitle: "Founder & Principal AI Architect",
        sameAs: [
          "https://alicankal.com",
          "https://www.linkedin.com/in/alicankal",
        ],
      },
      address: {
        "@type": "PostalAddress",
        addressCountry: "GB",
        addressRegion: "United Kingdom",
      },
      areaServed: [
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "AdministrativeArea", name: "Worldwide" },
      ],
      knowsAbout: [
        "AI Security & Governance",
        "EU AI Act Compliance",
        "Cybersecurity Audits",
        "OWASP Security",
        "AEO & LLM Search Optimisation",
        "Artificial Intelligence",
        "Machine Learning",
        "Computer Vision",
        "Next.js Development",
        "SaaS Product Engineering",
        "AI Automation Workflows",
        "IT Consultancy",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        email: "info@cankalsoftware.com",
        contactType: "customer service",
      },
      sameAs: [
        "https://www.linkedin.com/company/cankal_software",
        "https://github.com/cankalsoftware",
        "https://www.youtube.com/@CankalSoftware",
        "https://www.facebook.com/cankalsoftware",
        "https://www.instagram.com/@cankalsoftware",
        "https://alicankal.com",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://cankalsoftware.com/#website",
      url: "https://cankalsoftware.com",
      name: "CankalSoftware",
      alternateName: [
        "Cankal Software",
        "cankalsoftware",
        "cankalsoftware.com",
        "Cankal Software and IT Consultancy Ltd.",
      ],
      publisher: { "@id": "https://cankalsoftware.com/#organization" },
      inLanguage: "en-GB",
    },
    {
      "@type": "WebPage",
      "@id": "https://cankalsoftware.com/#webpage",
      url: "https://cankalsoftware.com",
      name: "CankalSoftware (Cankal Software) | AI, Cybersecurity & Web Engineering",
      isPartOf: { "@id": "https://cankalsoftware.com/#website" },
      about: { "@id": "https://cankalsoftware.com/#organization" },
      inLanguage: "en-GB",
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "h2"],
      },
    },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerList = await headers();
  const nonce = headerList.get("x-nonce") ?? undefined;
  const isAdminRoute = headerList.get("x-is-admin-route") === "1";

  if (isAdminRoute) {
    return (
      <html
        lang="en-GB"
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <head>
          <meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />
        </head>
        <body suppressHydrationWarning className="min-h-full flex flex-col relative">
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <div className="bg-glow"></div>
            <div className="bg-glow-2"></div>
            <main className="flex-1 w-full relative z-10">{children}</main>
          </ThemeProvider>
        </body>
      </html>
    );
  }

  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="CankalSoftware LLMs Summary"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms-full.txt"
          title="CankalSoftware LLMs Full Reference"
        />
        <script
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                'analytics_storage': 'denied',
                'ad_storage': 'denied',
                'ad_user_data': 'denied',
                'ad_personalization': 'denied',
                'wait_for_update': 500
              });
            `,
          }}
        />
        <script
          type="application/ld+json"
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col relative">
        <RecaptchaProvider nonce={nonce}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {/* Background glowing orbs */}
            <div className="bg-glow"></div>
            <div className="bg-glow-2"></div>

            <Navbar />
            <main className="flex-1 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-2 sm:mt-4 relative z-10">
              {children}
            </main>
            <Footer />
            <ScrollToTop />
            <CookieConsentBanner />
            <PageViewTracker />
          </ThemeProvider>
        </RecaptchaProvider>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} nonce={nonce} />
        )}
        <MetaPixel
          pixelId={process.env.NEXT_PUBLIC_FB_PIXEL_ID || "1643699187349283"}
          nonce={nonce}
        />
      </body>
    </html>
  );
}
