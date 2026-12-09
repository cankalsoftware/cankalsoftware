import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact CankalSoftware | Cankal Software and IT Consultancy Ltd.",
  description:
    "Get in touch with CankalSoftware (Cankal Software and IT Consultancy Ltd.) for custom AI systems, AI governance audits, SaaS engineering, cybersecurity hardening, and web development.",
  alternates: {
    canonical: "https://cankalsoftware.com/contact",
  },
  openGraph: {
    title: "Contact CankalSoftware (Cankal Software) | AI & Web Development",
    description:
      "Get in touch with CankalSoftware (Cankal Software and IT Consultancy Ltd.) for custom AI systems, AI governance, SaaS engineering, and cybersecurity hardening.",
    url: "https://cankalsoftware.com/contact",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact CankalSoftware (Cankal Software) | AI & Web Development",
    description:
      "Get in touch with CankalSoftware (Cankal Software and IT Consultancy Ltd.) for custom AI systems, AI governance, SaaS engineering, and cybersecurity hardening.",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
