"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Project } from "@/types/portfolio";
import { ArrowUpRight, Globe } from "lucide-react";

interface BentoCardProps {
  project: Project;
  index: number;
}

export function BentoCard({ project, index }: BentoCardProps) {
  const [thumbError, setThumbError] = useState(false);

  const getCleanDomain = (url: string) => {
    try {
      const parsed = new URL(url);
      return parsed.hostname + (parsed.pathname !== "/" ? parsed.pathname : "");
    } catch {
      return url.replace(/^https?:\/\//, "");
    }
  };

  const domain = getCleanDomain(project.url);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.02, 0.2) }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-black/[0.08] bg-white p-6 hover:border-[#FFA834] transition-all duration-300 shadow-sm hover:shadow-xl cursor-pointer font-sans"
    >
      {/* Full-Box Clickable Overlay — opens live website in new tab while current site remains untouched */}
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} live website in new tab (${domain})`}
        title={`Visit ${project.title} (${domain}) in new tab`}
        className="absolute inset-0 z-10 cursor-pointer"
      />

      <div className="relative z-0">
        {/* Top Header: Favicon/Icon + Domain + External Link Icon */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-black/10 bg-[#FDF3EA] p-0.5">
              {project.customThumb && !thumbError ? (
                <div className="relative h-full w-full overflow-hidden rounded-[8px]">
                  <Image
                    src={project.customThumb}
                    alt={`${project.title} - Website Development by Sachin Bandebuche Nagpur`}
                    fill
                    sizes="40px"
                    className="object-cover"
                    onError={() => setThumbError(true)}
                  />
                </div>
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-[8px] bg-[#F5F5F5] text-zinc-500 group-hover:text-[#FFA834] transition-colors">
                  <Globe className="h-4 w-4" />
                </div>
              )}
            </div>

            {/* Domain & Category */}
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-medium text-zinc-600 truncate group-hover:text-black transition-colors font-sans">
                {domain}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wide text-[#FFA834] font-sans">
                {project.category}
              </span>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/10 bg-[#F7F7F7] text-zinc-500 group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-white transition-all"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>

        {/* Project Title in Syne Bold */}
        <h3 className="text-lg font-bold tracking-tight text-[#111111] font-display group-hover:text-[#FFA834] transition-colors mb-2 line-clamp-1">
          {project.title}
        </h3>

        {/* Description in DM Sans */}
        <p className="text-xs text-zinc-600 leading-relaxed line-clamp-2 mb-4 font-sans font-normal">
          {project.description}
        </p>
      </div>

      {/* Footer: Tags & Status */}
      <div className="relative z-0 flex items-center justify-between gap-2 pt-4 border-t border-black/5">
        <div className="flex flex-wrap items-center gap-1.5 overflow-hidden h-6">
          {project.tags.slice(0, 2).map((tag, tagIdx) => (
            <span
              key={tagIdx}
              className="rounded-md border border-black/10 px-2.5 py-0.5 text-[10px] font-medium text-zinc-600 truncate max-w-[120px] font-sans"
            >
              {tag}
            </span>
          ))}
        </div>

        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-emerald-600 shrink-0 font-sans">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Live</span>
        </span>
      </div>
    </motion.article>
  );
}
