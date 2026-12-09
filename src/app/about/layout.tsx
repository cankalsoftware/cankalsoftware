import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About CankalSoftware (Cankal Software) | Ali Cankal",
  description:
    "Learn about CankalSoftware (Cankal Software and IT Consultancy Ltd.), founded by Ali Cankal (MSc). Discover our mission to build secure AI systems, SaaS platforms, and enterprise web applications.",
  alternates: {
    canonical: "https://cankalsoftware.com/about",
  },
  openGraph: {
    title: "About CankalSoftware (Cankal Software) | Ali Cankal",
    description:
      "Learn about CankalSoftware (Cankal Software and IT Consultancy Ltd.), founded by Ali Cankal (MSc). AI Systems, cybersecurity governance, SaaS platforms, and enterprise web applications.",
    url: "https://cankalsoftware.com/about",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "About CankalSoftware (Cankal Software) | Ali Cankal",
    description:
      "Learn about CankalSoftware (Cankal Software and IT Consultancy Ltd.), founded by Ali Cankal (MSc). AI Systems, cybersecurity governance, and enterprise web engineering.",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
