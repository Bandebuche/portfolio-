import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DEFAULT_PROFILE } from "@/data/profile";
import { Breadcrumbs } from "@/components/Breadcrumb";
import { CASE_STUDIES } from "@/data/caseStudies";
import { ArrowUpRight, CheckCircle2, Globe, MapPin, Tag, Terminal, MessageSquare, ArrowLeft, Sparkles } from "lucide-react";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({
    slug: cs.slug,
  }));
}

export function generateMetadata({ params }: Props): Metadata {
  const study = CASE_STUDIES.find((c) => c.slug === params.slug);
  if (!study) {
    return { title: "Case Study Not Found" };
  }

  const ogImage = study.customThumb?.startsWith("http")
    ? study.customThumb
    : `https://sachinbandebuche.cc.cd${study.customThumb || "/og-image.png"}`;

  return {
    title: `${study.title} | Nagpur Web Developer Case Study`,
    description: `Case study: How Sachin Bandebuche built ${study.title}. Problem, full-stack solution, tech stack, and results.`,
    alternates: {
      canonical: `https://sachinbandebuche.cc.cd/projects/${study.slug}`,
    },
    openGraph: {
      title: `${study.title} — Case Study`,
      description: study.subtitle,
      url: `https://sachinbandebuche.cc.cd/projects/${study.slug}`,
      siteName: "Sachin Bandebuche — Website Developer Nagpur",
      locale: "en_IN",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${study.title} — Case Study by Sachin Bandebuche`,
        },
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} — Case Study`,
      description: study.subtitle,
      images: [ogImage],
    },
  };
}

export default function CaseStudyPage({ params }: Props) {
  const study = CASE_STUDIES.find((c) => c.slug === params.slug);
  if (!study) {
    notFound();
  }

  const caseStudySchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: study.title,
    headline: study.title,
    description: study.subtitle,
    url: `https://sachinbandebuche.cc.cd/projects/${study.slug}`,
    image: study.customThumb,
    creator: {
      "@type": "Person",
      name: "Sachin Bandebuche",
      jobTitle: "Website Developer in Nagpur",
      url: "https://sachinbandebuche.cc.cd",
    },
    author: {
      "@type": "Person",
      name: "Sachin Bandebuche",
    },
    keywords: `Website Developer Nagpur, ${study.category}, ${study.techStack.join(", ")}`,
  };

  return (
    <div className="min-h-screen bg-[#FDF3EA] text-[#111111] selection:bg-[#FFA834]/30 selection:text-black font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema) }}
      />

      <Navbar profile={DEFAULT_PROFILE} />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <Breadcrumbs
          items={[
            { name: "Projects", href: "/#all-projects" },
            { name: study.title, href: `/projects/${study.slug}` },
          ]}
        />

        {/* Header */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFA834]/35 bg-white px-3 py-1 text-xs font-bold text-[#B45309] shadow-sm">
              <Tag className="w-3 h-3 text-[#FFA834]" />
              {study.category}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-zinc-700 shadow-sm">
              <MapPin className="w-3 h-3 text-emerald-600" />
              {study.location}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#111111] font-display mb-4 leading-tight">
            {study.title}
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed mb-6">
            {study.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-black/10">
            <a
              href={study.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#111111] hover:bg-[#FFA834] px-5 py-3 text-xs sm:text-sm font-bold text-white hover:text-[#111111] transition-all active:scale-95 shadow-sm"
            >
              <span>Visit Live Website ({study.liveDomain})</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <Link
              href="/#all-projects"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-zinc-600 hover:text-[#111111] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Projects</span>
            </Link>
          </div>
        </header>

        {/* Thumbnail Preview Banner */}
        <div className="relative mb-12 h-64 sm:h-96 w-full overflow-hidden rounded-3xl border border-black/10 bg-[#111111] shadow-md">
          <Image
            src={study.customThumb}
            alt={`${study.title} - Website Development by Sachin Bandebuche Nagpur`}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-[#111111]/90 border border-white/15 px-3 py-1.5 text-xs font-semibold text-white">
            <Globe className="w-3.5 h-3.5 text-emerald-400" />
            <span>Deployed Live: {study.liveDomain}</span>
          </div>
        </div>

        {/* Case Study Details */}
        <article className="space-y-8">
          {/* 1. Problem Statement */}
          <section className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-[#111111] font-display mb-3">
              1. The Challenge &amp; Business Problem
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              {study.problem}
            </p>
          </section>

          {/* 2. Technical Solution */}
          <section className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-[#111111] font-display mb-3">
              2. The Engineering Solution &amp; Architecture
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-6">
              {study.solution}
            </p>

            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">
              Technologies &amp; Frameworks Deployed:
            </h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {study.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="rounded-lg border border-black/10 bg-[#F5F5F5] px-3 py-1.5 text-xs font-semibold text-[#111111]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">
              Key Features Delivered:
            </h3>
            <ul className="space-y-2 text-sm text-zinc-700">
              {study.keyFeatures.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Visual Showcase: High-Resolution Screenshots */}
          {study.screenshots && study.screenshots.length > 0 && (
            <section className="space-y-8 rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 shadow-sm">
              <div className="border-b border-black/10 pb-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#FFA834]/35 bg-[#FDF3EA] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B45309] mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-[#FFA834]" />
                  <span>Production Visual Documentation &amp; Telemetry</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display mb-3">
                  🌟 {study.slug.startsWith("digital-azadi") ? "Digital Azadi Support System — Complete Dashboard Portfolio Showcase" : (study.slug === "supports-desk" ? "Student Support Desk & Analytics Portfolio Showcase" : `${study.title} Portfolio Showcase`)}
                </h2>
                <p className="text-sm text-zinc-600 leading-relaxed mb-4 max-w-3xl">
                  A complete portfolio showcase containing high-resolution screenshots of the production system interfaces, workflows, and backend integrations.
                </p>
                <div className="p-3.5 rounded-xl border border-[#FFA834]/35 bg-[#FDF3EA] text-[#111111] text-xs sm:text-sm flex items-start gap-3">
                  <span className="text-base shrink-0">🔒</span>
                  <p className="leading-relaxed">
                    <strong>Operational Notice:</strong> Complete production interface documentation with ticket queues, SLA dashboards, and live Google Sheets synchronization captured below.
                  </p>
                </div>
              </div>

              <div className="space-y-10">
                {study.screenshots.map((screen, idx) => (
                  <div
                    key={idx}
                    className="group rounded-2xl border border-black/10 bg-[#FAFAFA] overflow-hidden hover:border-[#FFA834] transition-all duration-300 shadow-sm"
                  >
                    {/* Module Title Header */}
                    <div className="p-5 sm:p-6 border-b border-black/[0.06] bg-white">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#111111] text-[11px] font-bold text-white">
                          MODULE 0{idx + 1}
                        </span>
                        {screen.caption && (
                          <span className="px-2.5 py-0.5 rounded-full border border-black/10 bg-[#F5F5F5] text-[11px] font-semibold text-zinc-700">
                            {screen.caption}
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#111111] font-display mb-1">
                        {screen.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed italic">
                        {screen.subtitle}
                      </p>
                    </div>

                    {/* Image Preview Container in macOS Style Browser Frame */}
                    <div className="relative border-b border-black/[0.06] bg-[#161618]">
                      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#202024]">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                          <span className="text-[11px] text-zinc-300 ml-2 truncate">
                            {screen.caption || screen.title.replace(/^[^a-zA-Z0-9]+/, "")}
                          </span>
                        </div>
                        <a
                          href={screen.image}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FFA834] hover:text-white transition-colors"
                          title="Open original high-resolution screenshot in new tab"
                        >
                          <span>Open High-Res</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </div>

                      <div className="relative w-full aspect-[16/9] sm:aspect-[16/10] overflow-hidden bg-black">
                        <Image
                          src={screen.image}
                          alt={`${screen.caption || screen.title} - ${study.title}`}
                          fill
                          sizes="(max-width: 896px) 100vw, 896px"
                          className="object-contain sm:object-cover object-top hover:scale-[1.01] transition-transform duration-500"
                        />
                      </div>

                      {screen.caption && (
                        <div className="px-4 py-2 bg-[#161618] border-t border-white/10 flex items-center justify-between text-[11px] text-zinc-300">
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span>Caption: <strong className="text-white">{screen.caption}</strong></span>
                          </div>
                          <span className="text-zinc-400">High-Resolution Preview</span>
                        </div>
                      )}
                    </div>

                    {/* Key Highlights */}
                    <div className="p-5 sm:p-6 bg-white">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">
                        Key Highlights:
                      </h4>
                      <ul className="space-y-2">
                        {screen.highlights.map((item, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 3. Results & Metrics */}
          <section className="rounded-2xl border border-black/[0.08] border-l-4 border-l-emerald-500 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Terminal className="w-4 h-4 text-emerald-600" />
              <h2 className="text-xl sm:text-2xl font-bold text-[#111111] font-display">
                3. Business Results &amp; Performance Metrics
              </h2>
            </div>
            <p className="text-xs text-zinc-500 mb-4">
              *Verified outcome data and performance indicators:
            </p>
            <div className="space-y-3">
              {study.metricsPlaceholder.map((metric, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border border-black/10 bg-[#F5F5F5] text-xs sm:text-sm font-semibold text-[#111111]"
                >
                  {metric}
                </div>
              ))}
            </div>
          </section>

          {/* 4. Client Testimonial */}
          <section className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-[#111111] font-display mb-4">
              4. Client Feedback &amp; Review
            </h2>
            <div className="p-5 rounded-2xl border border-[#FFA834]/30 bg-[#FDF3EA]">
              <blockquote className="text-sm sm:text-base text-zinc-700 italic mb-3 leading-relaxed">
                {study.testimonialPlaceholder.quote}
              </blockquote>
              <div className="text-xs sm:text-sm text-zinc-600">
                <strong className="text-[#111111] font-bold">{study.testimonialPlaceholder.author}</strong> —{" "}
                <span>{study.testimonialPlaceholder.role}</span>
              </div>
            </div>
          </section>
        </article>

        {/* Project CTA */}
        <section className="mt-12 rounded-3xl border-2 border-[#FFA834]/40 bg-white p-8 sm:p-10 text-center shadow-md">
          <h2 className="text-2xl font-bold text-[#111111] font-display mb-2">
            Want a Similar Solution Built for Your Business?
          </h2>
          <p className="text-sm text-zinc-600 max-w-xl mx-auto mb-6">
            Get in touch with Sachin Bandebuche in Nagpur to discuss your project requirements, timeline, and budget.
          </p>
          <a
            href={`https://wa.me/919168727315?text=Hi%20Sachin,%20I%20saw%20your%20case%20study%20on%20${encodeURIComponent(
              study.title
            )}%20and%20want%20to%20discuss%20a%20project`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 text-xs sm:text-sm font-bold tracking-wide transition-all shadow-sm"
          >
            <MessageSquare className="w-4 h-4 text-white" />
            <span>Chat on WhatsApp (+91 9168727315)</span>
          </a>
        </section>
      </main>

      <Footer profile={DEFAULT_PROFILE} />
    </div>
  );
}
