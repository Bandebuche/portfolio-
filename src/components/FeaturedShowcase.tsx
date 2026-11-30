"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Project } from "@/types/portfolio";
import { ArrowUpRight, Globe, FileText, Sparkles } from "lucide-react";

interface FeaturedShowcaseProps {
  projects: Project[];
}

export function FeaturedShowcase({ projects }: FeaturedShowcaseProps) {
  const featured = projects.slice(0, 6);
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
    "bg-[#1A1A1A]",
    "bg-[#9B51E0]",
    "bg-[#0D47A1]",
    "bg-[#00796B]",
    "bg-[#D84315]",
    "bg-[#263238]",
  ];

  return (
    <section id="portfolio" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-[#FDF8F3] text-[#111111]">
      
      {/* Section Header: Label + Headline */}
      <div className="flex flex-col items-center text-center mb-16">
        <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#FFA834] block mb-2 font-display">
          Portfolio
        </span>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] font-display">
          My recent w<span className="relative inline-block"><span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-[#FFA834] -z-0" /><span className="relative z-10">o</span></span>rk
        </h2>
        <p className="text-sm sm:text-base text-zinc-600 mt-3 max-w-xl">
          Selected high-impact commercial web platforms, Next.js applications, and e-commerce architectures.
        </p>
      </div>

      {/* 2-Column Grid (exact PDF structure) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 mb-14">
        {featured.map((project, idx) => {
          const hasError = imgError[project.id];
          const caseStudyUrl = caseStudyMap[project.id];
          const bg = cardBgs[idx % cardBgs.length];

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group relative flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-7 border border-black/[0.08] hover:border-[#FFA834] shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              {/* Full-Box Clickable Overlay — opens live site in new tab while current site remains untouched */}
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} in new tab`}
                title={`Visit ${project.title} in new tab`}
                className="absolute inset-0 z-10 cursor-pointer"
              />

              {/* Visual Mockup Container on Colored Backdrop */}
              <div className={`relative mb-6 h-60 sm:h-72 w-full overflow-hidden rounded-2xl ${bg} flex items-center justify-center p-4 sm:p-6 transition-transform duration-500 group-hover:scale-[1.01]`}>
                {project.customThumb && !hasError ? (
                  <div className="relative w-full h-full overflow-hidden rounded-xl shadow-2xl">
                    <Image
                      src={project.customThumb}
                      alt={`${project.title} - Website Development by Sachin Bandebuche Nagpur`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      onError={() => setImgError((prev) => ({ ...prev, [project.id]: true }))}
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center text-white/70">
                    <Globe className="h-12 w-12 mb-2" />
                    <span className="text-xs font-mono">{project.name}</span>
                  </div>
                )}
              </div>

              {/* Badges, Title & Launch Arrow */}
              <div>
                {/* Category Tags */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="rounded-full bg-[#FDF8F3] border border-black/10 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-700">
                    {project.category}
                  </span>
                  {project.tags.slice(0, 2).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="rounded-full bg-black/5 px-2.5 py-0.5 text-[10px] font-medium text-zinc-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Project Title with Arrow */}
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111111] font-display group-hover:text-[#FFA834] transition-colors">
                    {project.title}
                  </h3>

                  <div className="w-10 h-10 rounded-full border border-black/10 group-hover:border-black bg-white group-hover:bg-[#111111] text-zinc-600 group-hover:text-white flex items-center justify-center transition-all shrink-0">
                    <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-zinc-500 mt-2 line-clamp-2 font-normal">
                  {project.description}
                </p>

                {/* Case Study Link (if available) */}
                {caseStudyUrl && (
                  <div className="mt-4 pt-3 border-t border-black/5 flex justify-end relative z-20">
                    <Link
                      href={caseStudyUrl}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-700 hover:text-black transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#FFA834]" />
                      <span>Read Case Study ↗</span>
                    </Link>
                  </div>
                )}
              </div>

            </motion.div>
          );
        })}
      </div>

      {/* Wide Button: "View All 35+ Production Deployments ↗" (Page 3 top style) */}
      <div className="flex justify-center">
        <a
          href="#all-projects"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] hover:bg-[#FFA834] text-white hover:text-black px-10 py-4 text-sm font-bold tracking-wide shadow-md transition-all duration-300 active:scale-95"
        >
          <span>View All 35+ Production Deployments</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

    </section>
  );
}
