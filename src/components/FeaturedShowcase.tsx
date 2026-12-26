"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Project } from "@/types/portfolio";
import { ArrowUpRight, FileText, Lock } from "lucide-react";

interface FeaturedShowcaseProps {
  projects: Project[];
}

export function FeaturedShowcase({ projects }: FeaturedShowcaseProps) {
  // Showcase top 8 projects ordered cleanly: WordPress first -> Chakravyuh -> Shopify -> SaaS Dashboards
  const featured = projects.slice(0, 8);
  const [imgError, setImgError] = useState<{ [id: string]: boolean }>({});

  const caseStudyMap: { [id: string]: string } = {
    "site-fruffles": "/projects/fruffles",
    "site-justfarm": "/projects/justfarm",
    "site-supports-desk": "/projects/supports-desk",
    "site-piush-bhandari": "/projects/piush-bhandari",
    "site-digital-azadi-support": "/projects/digital-azadi-support",
    "site-digital-azadi-admin": "/projects/digital-azadi-admin",
  };

  const cardBgs = [
    "bg-[#161618]",
    "bg-[#1D4ED8]",
    "bg-[#0F766E]",
    "bg-[#7C3AED]",
    "bg-[#EA580C]",
    "bg-[#1E293B]",
    "bg-[#047857]",
    "bg-[#111827]",
  ];

  const getCleanDomain = (url: string) => {
    try {
      const parsed = new URL(url);
      return parsed.hostname.replace(/^www\./, "") + (parsed.pathname !== "/" ? parsed.pathname : "");
    } catch {
      return url.replace(/^https?:\/\//, "");
    }
  };

  return (
    <section id="portfolio" className="w-full bg-[#FDF3EA] text-[#111111] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching PDF Page 2 bottom */}
        <div className="flex flex-col items-center text-center mb-14">
          <span className="text-sm sm:text-base font-bold text-[#FFA834] block mb-2 font-display">
            Portfolio
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111111] font-display">
            My recent w<span className="relative inline-block"><span className="absolute bottom-0.5 sm:bottom-1 left-1/2 -translate-x-1/2 w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#FFA834] z-0" /><span className="relative z-10">o</span></span>rk
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 mt-3 max-w-xl font-sans">
            Featured WordPress websites prioritized at the top — explore all {projects.length} WordPress, Chakravyuh, Shopify &amp; AI deployments below.
          </p>
        </div>

        {/* 2-Column Showcase Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 mb-14">
          {featured.map((project, idx) => {
            const hasError = imgError[project.id];
            const caseStudyUrl = caseStudyMap[project.id];
            const bg = cardBgs[idx % cardBgs.length];
            const domain = getCleanDomain(project.url);

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.35) }}
                className="group relative flex flex-col justify-between cursor-pointer"
              >
                {/* Full-Box Clickable Overlay */}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} in new tab`}
                  title={`Visit ${project.title} in new tab`}
                  className="absolute inset-0 z-10 cursor-pointer"
                />

                {/* Visual Mockup Container */}
                <div className={`relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-3xl ${project.customThumb && !hasError ? "bg-[#0E0C18] p-0" : `${bg} p-4 sm:p-6`} flex items-center justify-center border border-black/[0.06] shadow-md transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:shadow-2xl`}>
                  {project.customThumb && !hasError ? (
                    <div className="relative w-full h-full overflow-hidden rounded-3xl">
                      <Image
                        src={project.customThumb}
                        alt={`${project.title} - Website Development by Sachin Bandebuche Nagpur`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        quality={95}
                        className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        onError={() => setImgError((prev) => ({ ...prev, [project.id]: true }))}
                      />
                    </div>
                  ) : (
                    /* Clean Editorial Mini-Browser Mockup Card when no static screenshot exists */
                    <div className="w-full h-full rounded-2xl bg-white/95 text-[#111111] shadow-2xl flex flex-col justify-between overflow-hidden border border-white/20">
                      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F5F5] border-b border-black/5">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                        </div>
                        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-white border border-black/10 text-[10px] font-sans font-medium text-zinc-600 truncate max-w-[190px]">
                          <Lock className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
                          <span className="truncate">{domain}</span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 uppercase">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Live
                        </span>
                      </div>

                      <div className="p-5 sm:p-6 flex flex-col items-start justify-center flex-1 text-left">
                        <span className="inline-block rounded-full bg-[#FFA834]/15 text-[#D97706] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-2">
                          {project.category}
                        </span>
                        <div className="text-xl sm:text-2xl font-bold font-display text-[#111111] leading-snug line-clamp-1">
                          {project.title}
                        </div>
                        <p className="text-xs text-zinc-500 mt-1.5 line-clamp-2 font-sans">
                          {project.description}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Pill Tags Row */}
                <div className="flex flex-wrap items-center gap-2 mb-3 font-sans">
                  <span className="rounded-md border border-black/15 bg-white/60 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#111111]">
                    {project.category}
                  </span>
                  {project.tags.slice(0, 2).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="rounded-md border border-black/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-zinc-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title & Right Launch Arrow */}
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#111111] font-display group-hover:text-[#FFA834] transition-colors">
                    {project.title}
                  </h3>

                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-[#111111] group-hover:bg-[#111111] group-hover:text-white transition-all shrink-0">
                    <ArrowUpRight className="w-6 h-6 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-zinc-600 mt-1.5 line-clamp-2 font-sans font-normal">
                  {project.description}
                </p>

                {/* Optional Case Study Link */}
                {caseStudyUrl && (
                  <div className="mt-3 relative z-20">
                    <Link
                      href={caseStudyUrl}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] hover:text-[#FFA834] transition-colors font-sans"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#FFA834]" />
                      <span>Read Full Case Study ↗</span>
                    </Link>
                  </div>
                )}

              </motion.div>
            );
          })}
        </div>

        {/* Full-Width Dark CTA Button */}
        <a
          href="#all-projects"
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#111111] hover:bg-[#FFA834] text-white hover:text-[#111111] px-8 py-4 text-sm font-bold tracking-wide shadow-sm transition-all duration-300 font-sans"
        >
          <span>View All {projects.length} Production Systems</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>

      </div>
    </section>
  );
}
