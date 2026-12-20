import Link from "next/link";
import { Mail, MapPin, Globe2, ExternalLink } from "lucide-react";

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3v6Z" />
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const DiscordIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
);

const socialLinks = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/@CankalSoftware",
    icon: YoutubeIcon,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/cankalsoftware",
    icon: FacebookIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/@cankalsoftware",
    icon: InstagramIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/cankal_software",
    icon: LinkedinIcon,
  },
  {
    label: "Discord",
    href: "https://discord.gg/SCXmnXCQt",
    icon: DiscordIcon,
  },
];

export function Footer() {
  return (
    <footer className="mt-20 py-12 border-t border-[var(--border)] relative z-10 bg-black/5 backdrop-blur-sm dark:bg-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand & UK Reg */}
          <div className="space-y-3 text-center sm:text-left">
            <h3 className="font-bold text-lg">Cankal Software and IT Consultancy Ltd.</h3>
            <p className="text-sm opacity-75 max-w-sm">
              Specialized in AI Transformation, Computer Vision systems (Firevision), enterprise SaaS architecture, and high-performance web development.
            </p>
            <div className="flex flex-col gap-2 pt-2 text-sm opacity-80 justify-center sm:justify-start">
              <span className="flex items-center gap-2 justify-center sm:justify-start">
                <Mail className="h-4 w-4 text-[#2563eb] dark:text-[#00f0ff]" /> info@cankalsoftware.com
              </span>
              <span className="flex items-center gap-2 justify-center sm:justify-start">
                <MapPin className="h-4 w-4 text-[#2563eb] dark:text-[#00f0ff]" /> United Kingdom
              </span>
            </div>
            <div className="flex items-center gap-2.5 pt-3 justify-center sm:justify-start">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Cankal Software on ${label}`}
                  title={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-foreground/80 hover:text-[#2563eb] dark:hover:text-[#00f0ff] hover:border-[#2563eb]/40 dark:hover:border-[#00f0ff]/40 hover:bg-[#2563eb]/10 dark:hover:bg-[#00f0ff]/10 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Navigation & Tools */}
          <div className="text-center sm:text-left space-y-2">
            <h4 className="font-semibold text-sm uppercase tracking-wider text-[#2563eb] dark:text-[#00f0ff]">
              Navigation &amp; Tools
            </h4>
            <ul className="space-y-1.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="font-medium text-foreground/80 hover:text-[#2563eb] dark:hover:text-[#00f0ff] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="font-medium text-foreground/80 hover:text-[#2563eb] dark:hover:text-[#00f0ff] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/book"
                  className="font-medium text-foreground/80 hover:text-[#2563eb] dark:hover:text-[#00f0ff] transition-colors inline-flex items-center gap-1.5 justify-center sm:justify-start"
                >
                  The AI-Augmented SDLC{" "}
                  <span className="text-[10px] px-1.5 py-0.5 bg-blue-500/10 dark:bg-purple-500/20 text-[#2563eb] dark:text-[#00f0ff] rounded font-bold">
                    BOOK
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-medium text-foreground/80 hover:text-[#2563eb] dark:hover:text-[#00f0ff] transition-colors"
                >
                  Contact &amp; Enquiries
                </Link>
              </li>
              <li>
                <Link
                  href="/price-guide"
                  className="font-medium text-foreground/80 hover:text-[#2563eb] dark:hover:text-[#00f0ff] transition-colors"
                >
                  Price Guide
                </Link>
              </li>
              <li className="pt-1.5">
                <span className="block text-xs font-semibold uppercase tracking-wider text-foreground/60">
                  Tools
                </span>
                <ul className="mt-1.5 space-y-1.5 sm:pl-3.5 sm:border-l sm:border-black/10 dark:sm:border-white/10">
                  <li>
                    <Link
                      href="/ai-governance"
                      className="text-sm font-medium text-foreground/80 hover:text-[#2563eb] dark:hover:text-[#00f0ff] transition-colors inline-flex items-center gap-1.5 justify-center sm:justify-start"
                    >
                      AI Security &amp; Governance{" "}
                      <span className="text-[10px] px-1.5 py-0.5 bg-indigo-500/10 dark:bg-cyan-500/20 text-indigo-600 dark:text-[#00f0ff] rounded font-bold">
                        REPORT
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/aeo-scanner"
                      className="text-sm font-medium text-foreground/80 hover:text-[#2563eb] dark:hover:text-[#00f0ff] transition-colors inline-flex items-center gap-1.5 justify-center sm:justify-start"
                    >
                      AEO &amp; LLM Scanner{" "}
                      <span className="text-[10px] px-1.5 py-0.5 bg-blue-500/10 dark:bg-purple-500/20 text-[#2563eb] dark:text-[#00f0ff] rounded font-bold">
                        AI
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/health-check"
                      className="text-sm font-medium text-foreground/80 hover:text-[#2563eb] dark:hover:text-[#00f0ff] transition-colors inline-flex items-center gap-1.5 justify-center sm:justify-start"
                    >
                      Website Health Audit{" "}
                      <span className="text-[10px] px-1.5 py-0.5 bg-teal-500/10 dark:bg-emerald-500/20 text-teal-700 dark:text-emerald-400 rounded font-bold">
                        HEALTH
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/vulnerability-check"
                      className="text-sm font-medium text-foreground/80 hover:text-[#2563eb] dark:hover:text-[#00f0ff] transition-colors inline-flex items-center gap-1.5 justify-center sm:justify-start"
                    >
                      Vulnerability Check{" "}
                      <span className="text-[10px] px-1.5 py-0.5 bg-emerald-500/10 dark:bg-cyan-500/20 text-emerald-700 dark:text-[#00f0ff] rounded font-bold">
                        CVE
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/cve-tracker"
                      className="text-sm font-medium text-foreground/80 hover:text-[#2563eb] dark:hover:text-[#00f0ff] transition-colors inline-flex items-center gap-1.5 justify-center sm:justify-start"
                    >
                      Top 10 CVE Tracker{" "}
                      <span className="text-[10px] px-1.5 py-0.5 bg-red-500/10 dark:bg-rose-500/20 text-red-600 dark:text-rose-400 rounded font-bold">
                        LIVE
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/owasp-check"
                      className="text-sm font-medium text-foreground/80 hover:text-[#2563eb] dark:hover:text-[#00f0ff] transition-colors inline-flex items-center gap-1.5 justify-center sm:justify-start"
                    >
                      OWASP Top 10 Audit{" "}
                      <span className="text-[10px] px-1.5 py-0.5 bg-purple-500/10 dark:bg-purple-500/20 text-[#9333ea] dark:text-[#00f0ff] rounded font-bold">
                        2026
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/email-analysis"
                      className="text-sm font-medium text-foreground/80 hover:text-[#2563eb] dark:hover:text-[#00f0ff] transition-colors inline-flex items-center gap-1.5 justify-center sm:justify-start"
                    >
                      Email Phishing Analysis{" "}
                      <span className="text-[10px] px-1.5 py-0.5 bg-red-500/10 dark:bg-rose-500/20 text-red-600 dark:text-rose-400 rounded font-bold">
                        SECURITY
                      </span>
                    </Link>
                  </li>
                  <li>
                    <a
                      href="https://github.com/cankalsoftware/Google-Scrape"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-foreground/80 hover:text-[#2563eb] dark:hover:text-[#00f0ff] transition-colors inline-flex items-center gap-1.5 justify-center sm:justify-start"
                    >
                      Google Scrape App{" "}
                      <span className="text-[10px] px-1.5 py-0.5 bg-amber-500/10 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 rounded font-bold">
                        OPEN SOURCE
                      </span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* Col 3: Founder & Platforms */}
          <div className="text-center sm:text-left space-y-2">
            <h4 className="font-semibold text-sm uppercase tracking-wider text-[#2563eb] dark:text-[#00f0ff]">
              Founder &amp; Platforms
            </h4>
            <ul className="space-y-1.5 text-sm opacity-80">
              <li>
                <a
                  href="https://alicankal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00f0ff] transition-colors inline-flex items-center gap-1.5"
                >
                  <Globe2 className="w-3.5 h-3.5" /> Ali Cankal (Founder) <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://firevision.uk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00f0ff] transition-colors inline-flex items-center gap-1.5"
                >
                  Firevision.uk <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.firevision.uk/evacuation-app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00f0ff] transition-colors inline-flex items-center gap-1.5"
                >
                  Evacuation App <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal & Compliance */}
          <div className="text-center sm:text-left space-y-2">
            <h4 className="font-semibold text-sm uppercase tracking-wider text-[#2563eb] dark:text-[#00f0ff]">
              Legal &amp; Compliance
            </h4>
            <ul className="space-y-1.5 text-sm opacity-80">
              <li>
                <Link href="/privacy-policy" className="hover:text-[#00f0ff] transition-colors">
                  Privacy Policy (GDPR)
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-[#00f0ff] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="hover:text-[#00f0ff] transition-colors">
                  Cookie Policy (PECR)
                </Link>
              </li>
              <li>
                <Link href="/acceptable-use" className="hover:text-[#00f0ff] transition-colors">
                  Acceptable Use Policy
                </Link>
              </li>
              <li>
                <Link href="/service-level-agreement" className="hover:text-[#00f0ff] transition-colors">
                  Service Level Agreement (SLA)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs opacity-60 text-center md:text-left">
          <p>&copy; {new Date().getFullYear()} Cankal Software and IT Consultancy Ltd. All rights reserved.</p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-end">
            <span>UK Registered Company</span>
            <span>•</span>
            <span>UK GDPR &amp; PECR Compliant</span>
            <span>•</span>
            <span>NCSC Cyber Essentials Aligned</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
