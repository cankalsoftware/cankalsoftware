import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Companion | The AI-Augmented SDLC",
  description:
    "Private reader companion hub for book updates, amendments, and downloadable project skills.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noarchive: true,
    nosnippet: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      nosnippet: true,
    },
  },
};

export default function BookCompanionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
