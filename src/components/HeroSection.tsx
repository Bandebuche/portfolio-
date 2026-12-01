"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Profile } from "@/types/portfolio";
import { ArrowUpRight, ArrowDown } from "lucide-react";

interface HeroSectionProps {
  profile: Profile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section className="relative flex flex-col justify-center items-center pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#FDF3EA] text-[#111111]">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading, Bio, CTAs, Social Proof (Col 7) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Greeting with horizontal accent line (PDF Page 1) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="w-11 h-[2px] bg-[#111111]" />
              <span className="text-base sm:text-xl font-bold text-[#111111] font-display">
                Hello, I&apos;m <span className="inline-block">✌️</span>
              </span>
            </motion.div>

            {/* Primary H1 in Syne Bold with Golden Circle behind 'S' */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl sm:text-7xl lg:text-[5.5rem] font-bold tracking-tight text-[#111111] leading-[1.02] mb-6 font-display"
            >
              <span className="relative inline-block">
                <span className="absolute bottom-1 sm:bottom-2 -left-2 w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-[#FFA834] z-0" />
                <span className="relative z-10">S</span>
              </span>achin
              <br />
              Bandebuche
            </motion.h1>

            {/* Subtitle in clean DM Sans Medium/Bold */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="mb-4 font-sans"
            >
              <h2 className="text-lg sm:text-xl font-bold text-[#111111]/90 font-sans tracking-normal">
                Website Developer <span className="text-zinc-400 font-normal mx-1.5">|</span> Based in Nagpur, India
              </h2>
            </motion.div>

            {/* Concise intro paragraph (SEO + GEO clear factual sentence) */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="text-sm sm:text-base text-zinc-600 max-w-xl leading-relaxed mb-8 font-sans font-normal"
            >
              Independent freelance website developer in Nagpur building fast <strong className="text-[#111111] font-semibold">Next.js web applications</strong>, custom <strong className="text-[#111111] font-semibold">WordPress portals</strong>, and high-converting <strong className="text-[#111111] font-semibold">Shopify stores</strong> for businesses worldwide.
            </motion.p>

            {/* Action Buttons: "Let's Talk ↗" and "My Work ↗" */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="flex flex-wrap items-center gap-4 mb-12 w-full font-sans"
            >
              <a
                href={profile.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                title="Chat on WhatsApp: +91 9168727315"
                className="inline-flex items-center gap-2 rounded-lg bg-[#111111] hover:bg-[#FFA834] text-white hover:text-[#111111] px-7 py-3.5 text-sm font-semibold transition-all duration-300 shadow-sm active:scale-95"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-lg border border-black/25 hover:border-black bg-transparent hover:bg-black hover:text-white text-[#111111] px-7 py-3.5 text-sm font-semibold transition-all duration-300 active:scale-95"
              >
                <span>My Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Metric & Quick Social Handles Bar (matching PDF Page 1 bottom) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-[#111111] font-sans"
            >
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-bold text-[#111111] font-display">
                  35+
                </span>
                <span className="text-xs sm:text-sm font-medium text-zinc-700">
                  Shipped projects
                </span>
              </div>

              <span className="text-zinc-400">|</span>

              <div className="flex items-center gap-4 font-bold text-[#111111] text-sm">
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
            </motion.div>

          </div>

          {/* Right Column: Signature Angled Orange Card + Transparent Studio Cutout + Cursive Watermark + Rotating Badge */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-full max-w-[430px] sm:max-w-[460px] aspect-square flex items-end justify-center"
            >
              {/* Angled Golden-Orange Blob/Card matching PDF Page 1 */}
              <div
                aria-hidden="true"
                className="absolute inset-x-3 sm:inset-x-4 top-6 bottom-0 rounded-[3rem] sm:rounded-[4rem] bg-gradient-to-tr from-[#FF981A] via-[#FFA834] to-[#FFB950] shadow-xl overflow-hidden -rotate-6"
              >
                {/* Flowing white cursive signature across orange card behind portrait */}
                <div className="absolute inset-0 flex items-center justify-center font-signature text-white/60 text-5xl sm:text-6xl select-none pointer-events-none -rotate-12 -translate-y-4">
                  Sachin Bandebuche
                </div>
              </div>

              {/* Transparent Studio Cutout Portrait framed pixel-flush inside bottom of angled card */}
              <div className="absolute inset-x-3 sm:inset-x-4 top-0 bottom-0 z-10 overflow-hidden rounded-b-[3rem] sm:rounded-b-[4rem] -rotate-6 flex items-end justify-center pointer-events-none">
                <div className="rotate-6 w-[104%] h-[92%] translate-y-2 flex items-end justify-center">
                  <Image
                    src="/sachin-hero-cutout.png"
                    alt="Sachin Bandebuche — Website Developer in Nagpur, Maharashtra"
                    width={640}
                    height={640}
                    priority
                    className="w-full h-full object-contain object-bottom drop-shadow-[0_14px_24px_rgba(0,0,0,0.18)]"
                  />
                </div>
              </div>

              {/* Rotating "CONTACT ME" Circular Badge */}
              <a
                href="#specialties"
                aria-label="Scroll down to specialties"
                className="absolute -bottom-4 right-2 sm:-right-3 z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#111111] hover:bg-[#FFA834] text-white hover:text-black transition-all duration-300 shadow-2xl flex items-center justify-center group active:scale-95"
              >
                <svg
                  className="absolute inset-0 w-full h-full animate-[spin_12s_linear_infinite]"
                  viewBox="0 0 100 100"
                >
                  <path
                    id="circlePathHero"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    fill="none"
                  />
                  <text className="text-[9.5px] font-sans tracking-[0.22em] uppercase font-bold fill-current">
                    <textPath xlinkHref="#circlePathHero">
                      • CONTACT ME • CONTACT ME •
                    </textPath>
                  </text>
                </svg>

                <div className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full bg-white text-black group-hover:bg-black group-hover:text-white transition-colors">
                  <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
                </div>
              </a>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
