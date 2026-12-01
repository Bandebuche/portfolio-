"use client";

import React from "react";
import Link from "next/link";
import { Profile } from "@/types/portfolio";
import { ArrowUpRight, ArrowUp } from "lucide-react";

interface FooterProps {
  profile: Profile;
}

export function Footer({ profile }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="w-full bg-[#111111] text-white pt-16 pb-24 px-4 sm:px-6 lg:px-8 font-sans overflow-hidden">
      <div className="mx-auto max-w-7xl">
        
        {/* Top & Middle Grid matching PDF Page 4 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 mb-12 sm:mb-14">
          
          {/* Left Column: "Let's work together" */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white font-display leading-[1.08] mb-6">
                <span className="relative inline-block">
                  <span className="absolute bottom-0.5 -left-1.5 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#FFA834] z-0" />
                  <span className="relative z-10">L</span>
                </span>et&apos;s work
                <br />
                together
              </h2>

              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-zinc-300 font-sans">
                <span>Based in Nagpur, India</span>
                <span className="text-zinc-600">|</span>
                <div className="flex flex-wrap items-center gap-3 font-medium">
                  <a
                    href={profile.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FFA834] transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href={profile.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FFA834] transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={profile.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FFA834] transition-colors"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FFA834] transition-colors"
                  >
                    Resume
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right 2 Cards Side-by-Side */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Card 1: Email */}
            <a
              href="mailto:sachinbandebuche@gmail.com"
              className="group p-6 sm:p-7 rounded-2xl bg-transparent hover:bg-white/[0.04] border border-white/15 hover:border-[#FFA834] transition-all duration-300 flex flex-col justify-between min-h-[140px] sm:min-h-[155px]"
            >
              <span className="text-sm font-bold text-white font-display leading-snug">
                Looking for a website developer?
              </span>
              <div className="flex items-center justify-between gap-3 mt-6 sm:mt-8">
                <span className="text-xs sm:text-base font-bold font-display text-[#FFA834] break-all">
                  sachinbandebuche@gmail.com
                </span>
                <ArrowUpRight className="w-5 h-5 text-white/70 group-hover:text-[#FFA834] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>

            {/* Card 2: Phone / WhatsApp */}
            <a
              href={profile.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 sm:p-7 rounded-2xl bg-transparent hover:bg-white/[0.04] border border-white/15 hover:border-[#FFA834] transition-all duration-300 flex flex-col justify-between min-h-[140px] sm:min-h-[155px]"
            >
              <span className="text-sm font-bold text-white font-display leading-snug">
                Want a direct call or WhatsApp quote?
              </span>
              <div className="flex items-center justify-between gap-3 mt-6 sm:mt-8">
                <span className="text-base sm:text-lg font-bold font-display text-[#FFA834]">
                  +91 9168727315
                </span>
                <ArrowUpRight className="w-5 h-5 text-white/70 group-hover:text-[#FFA834] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          </div>

        </div>

        {/* Full Unclipped Giant Display Name "SACHIN" scaling responsively across all screens */}
        <div className="relative py-4 sm:py-8 select-none pointer-events-none text-center w-full overflow-hidden">
          <span className="text-[clamp(3.6rem,20vw,13.5rem)] font-extrabold uppercase tracking-[0.04em] text-[#F6DFC9] whitespace-nowrap block font-display leading-none mx-auto">
            SACHIN
          </span>
        </div>

        {/* Bottom Bar: Copyright on left, Back to Top on right */}
        <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-zinc-400 text-center sm:text-left">
          <div>
            ©{new Date().getFullYear()} Sachin Bandebuche, All Rights Reserved
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            <Link href="/llms.txt" className="hover:text-white transition-colors">
              llms.txt
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">
              sitemap.xml
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-[#FFA834] transition-colors cursor-pointer font-medium"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#FFA834]" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
