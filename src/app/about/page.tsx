"use client";

import { motion } from "framer-motion";
import { GlassContainer } from "@/components/UIComponents";
import {
  Award,
  BrainCircuit,
  Users,
  Code2,
  ExternalLink,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Globe2,
  Compass,
  Target,
  Building2,
} from "lucide-react";
import Link from "next/link";

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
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

export default function AboutPage() {
  return (
    <div className="pt-4 pb-12 md:pt-6 md:pb-16 flex flex-col gap-12">
      {/* 1. Header Section */}
      <section className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border border-[#2563eb]/30 dark:border-[#b52bff]/30 text-sm font-medium">
            <Sparkles className="w-4 h-4 text-[#2563eb] dark:text-[#b52bff]" />
            <span>UK Registered IT Consultancy &amp; AI Lab</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About <span className="text-[#2563eb] dark:text-[#00f0ff]">Cankal Software</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            At Cankal Software and IT Consultancy Ltd., we architect modern digital intelligence.
            From proprietary computer vision platforms to enterprise SaaS and high-converting web applications,
            we deliver scalable technology built to outperform.
          </p>
        </motion.div>
      </section>

      {/* 2. About Cankal Software & Company LinkedIn */}
      <section>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <GlassContainer className="p-8 md:p-12 border border-black/10 dark:border-white/10">
            <div className="flex flex-col lg:flex-row gap-8 items-start justify-between">
              <div className="space-y-4 max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#2563eb] dark:text-[#00f0ff]">
                  <Building2 className="w-4 h-4" /> Company Overview • United Kingdom
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">
                  Who We Are &amp; What We Engineer
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  Headquartered in the United Kingdom, <strong>Cankal Software and IT Consultancy Ltd.</strong> partners with founders, startups, and enterprise teams worldwide to deliver tier-one software engineering, AI transformation, and digital security diagnostics.
                </p>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  From conceptualising and scaling proprietary products like <strong>Firevision</strong> and the <strong>Evacuation App</strong> to building bespoke Next.js SaaS platforms, clinical operating systems, and automated AI workflows, every system we ship is engineered for speed, security, and measurable business impact.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {[
                    "AI Transformation & Agentic Workflows",
                    "Computer Vision & Real-Time IoT",
                    "Custom SaaS & Next.js Web Engineering",
                    "Cybersecurity, OWASP & AEO Tooling",
                  ].map((capability) => (
                    <div
                      key={capability}
                      className="flex items-center gap-2 text-xs sm:text-sm font-medium text-foreground/90"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#2563eb] dark:text-[#00f0ff] shrink-0" />
                      <span>{capability}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="w-full lg:w-auto shrink-0 flex flex-col gap-3">
                <a
                  href="https://www.linkedin.com/company/cankal_software"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-[#2563eb]/10 hover:bg-[#2563eb]/20 text-[#2563eb] dark:text-[#00f0ff] border border-[#2563eb]/30 dark:border-[#00f0ff]/30 text-center font-semibold text-sm transition-all flex items-center justify-center gap-2"
                >
                  <LinkedinIcon className="w-4 h-4" /> Company LinkedIn <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  href="/contact"
                  className="px-6 py-3 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] text-white text-center font-semibold text-sm transition-all shadow-lg"
                >
                  Work With Us
                </Link>
              </div>
            </div>
          </GlassContainer>
        </motion.div>
      </section>

      {/* 3. Our Mission & Vision */}
      <section className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <GlassContainer className="h-full p-8 border border-black/10 dark:border-white/10 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-blue-500/10 dark:bg-white/5 flex items-center justify-center text-[#2563eb] dark:text-[#00f0ff]">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">Our Mission</h2>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              To bridge classical software engineering discipline with modern artificial intelligence—helping organisations automate complex workflows, launch resilient SaaS products, and adopt AI safely without sacrificing code quality, security, or human accountability.
            </p>
          </GlassContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <GlassContainer className="h-full p-8 border border-black/10 dark:border-white/10 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-purple-500/10 dark:bg-white/5 flex items-center justify-center text-[#9333ea] dark:text-[#b52bff]">
              <Compass className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">Our Vision</h2>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              A software industry where intelligent, AI-augmented systems amplify human craft rather than replace it—setting the benchmark for trustworthy computer vision, high-performance web architecture, and governed agentic software delivery across the UK and globally.
            </p>
          </GlassContainer>
        </motion.div>
      </section>

      {/* Core Values Section */}
      <section className="grid md:grid-cols-3 gap-8">
        {[
          {
            icon: <BrainCircuit className="w-8 h-8 mb-4 text-[#b52bff]" />,
            title: "AI-First Engineering",
            desc: "Every architecture is designed with intelligent automation at its core, enabling exponential scalability and operational efficiency.",
          },
          {
            icon: <Users className="w-8 h-8 mb-4 text-[#00f0ff]" />,
            title: "Client-Centred Execution",
            desc: "We partner directly with founders, executives, and enterprise teams to turn friction points into high-ROI digital solutions.",
          },
          {
            icon: <Award className="w-8 h-8 mb-4 text-[#2563eb]" />,
            title: "Uncompromising Quality",
            desc: "We do not build generic templates. Every line of code is bespoke, high-performance, and engineered to stand out reliably.",
          },
        ].map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <GlassContainer className="h-full flex flex-col items-center text-center border border-black/10 dark:border-white/10">
              {item.icon}
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </GlassContainer>
          </motion.div>
        ))}
      </section>

      {/* 4. Founder Spotlight (Below Mission & Vision) */}
      <section>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <GlassContainer className="p-8 md:p-12 relative overflow-hidden border border-blue-500/20 dark:border-[#b52bff]/30">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-1 flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-black/10 dark:border-white/10 pb-8 md:pb-0 md:pr-8">
                <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-gradient-to-tr from-[#2563eb] via-[#9333ea] to-[#00f0ff] p-1 mb-4 shadow-xl shadow-blue-500/20">
                  <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-3xl font-black text-white">
                    AC
                  </div>
                </div>
                <h2 className="text-2xl font-bold">Ali Cankal (MSc)</h2>
                <p className="text-sm font-medium text-[#2563eb] dark:text-[#00f0ff] mt-1">
                  Founder &amp; Lead Architect
                </p>
                <div className="mt-4 flex flex-wrap gap-2 justify-center">
                  <a
                    href="https://www.linkedin.com/in/alicankal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#2563eb]/10 hover:bg-[#2563eb]/20 text-[#2563eb] dark:text-[#00f0ff] border border-[#2563eb]/30 transition-all"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" /> Ali Cankal LinkedIn <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href="https://alicankal.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 transition-all"
                  >
                    <Globe2 className="w-3.5 h-3.5" /> alicankal.com <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="md:col-span-2 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-blue-600 dark:text-purple-400">
                  <Code2 className="w-4 h-4" /> Meet the Founder
                </div>
                <h3 className="text-xl md:text-2xl font-bold">
                  Over 25 Years of Real-World Software Engineering &amp; AI Leadership
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  <strong>Ali Cankal (MSc)</strong> is a software developer, technical tutor, and the Founder &amp; Lead Architect of Cankal Software and IT Consultancy Ltd. in the United Kingdom. With over 25 years of industry experience across enterprise systems, machine learning, computer vision, cybersecurity, and modern SaaS platforms, he helps developers and organisations adopt AI without sacrificing engineering craft.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  He is also the author of{" "}
                  <Link
                    href="/book"
                    className="font-semibold text-[#2563eb] dark:text-[#00f0ff] hover:underline"
                  >
                    The AI-Augmented SDLC: From Classical Foundations to Agentic Software Delivery
                  </Link>
                  , sharing practical workflows grounded in classical engineering discipline.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                  {[
                    "AI System Design",
                    "Computer Vision",
                    "Cybersecurity",
                    "Next.js & Cloud",
                    "SaaS Architecture",
                    "Technical Tutoring",
                  ].map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2563eb] dark:text-[#00f0ff]" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="w-4 h-4 text-[#2563eb] dark:text-[#00f0ff] shrink-0" />
                  <span>
                    Company updates on{" "}
                    <a
                      href="https://www.linkedin.com/company/cankal_software"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#2563eb] dark:text-[#00f0ff] hover:underline"
                    >
                      Cankal Software LinkedIn
                    </a>
                  </span>
                </div>
              </div>
            </div>
          </GlassContainer>
        </motion.div>
      </section>
    </div>
  );
}
