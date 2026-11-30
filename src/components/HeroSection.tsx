"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Profile } from "@/types/portfolio";
import { ArrowUpRight, ArrowDown, MapPin, Sparkles, MessageSquare } from "lucide-react";

interface HeroSectionProps {
  profile: Profile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#FDF8F3] text-[#111111]">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading, Bio, CTAs, Social Proof (Col 7) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Greeting with horizontal accent line */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="w-10 h-[2px] bg-zinc-900 rounded-full" />
              <span className="text-base sm:text-lg font-medium text-zinc-800">
                Hello, I&apos;m <span className="inline-block animate-wave origin-[70%_70%]">👋</span>
              </span>
            </motion.div>

            {/* Signature Headline with Orange Circle Accent behind 'S' */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-[#111111] leading-[1.02] mb-6 font-display"
            >
              <span className="relative inline-block mr-1">
                <span className="absolute bottom-1 sm:bottom-3 left-1/2 -translate-x-1/2 w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-[#FFA834] -z-0" />
                <span className="relative z-10">S</span>
              </span>achin
              <br />
              Bandebuche
            </motion.h1>

            {/* Subtitle / Role */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="mb-4"
            >
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-800 font-sans">
                Website Developer <span className="text-[#FFA834] font-normal mx-1">|</span> Based in Nagpur, India
              </h2>
            </motion.div>

            {/* Intro paragraph optimized for SEO, GEO and conversion */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="text-base sm:text-lg text-zinc-600 max-w-xl leading-relaxed mb-8 font-normal"
            >
              Independent freelance website developer in Nagpur crafting high-speed <strong className="text-[#111111] font-semibold">Next.js web applications</strong>, responsive <strong className="text-[#111111] font-semibold">WordPress portals</strong>, and conversion-focused <strong className="text-[#111111] font-semibold">Shopify stores</strong> designed to rank on Google and scale your business.
            </motion.p>

            {/* Action Buttons: "Let's Talk ↗" and "My Work ↗" */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="flex flex-wrap items-center gap-4 mb-10 w-full"
            >
              <a
                href={profile.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                title="Chat on WhatsApp: +91 9168727315"
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] hover:bg-[#FFA834] text-white hover:text-[#111111] px-7 py-3.5 text-sm font-semibold tracking-wide shadow-md transition-all duration-300 active:scale-95"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-black/20 hover:border-black bg-white hover:bg-black hover:text-white text-[#111111] px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 active:scale-95 shadow-sm"
              >
                <span>My Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Social Proof Metric & Handles */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 sm:gap-6 pt-6 border-t border-black/10 text-xs sm:text-sm text-zinc-600 font-sans"
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black text-[#111111] font-display">
                  35+
                </span>
                <span className="text-xs font-medium text-zinc-700 leading-tight">
                  Shipped Live<br />Projects
                </span>
              </div>

              <span className="text-zinc-300">|</span>

              <div className="flex items-center gap-3 font-medium text-zinc-800">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFA834] transition-colors"
                >
                  GitHub
                </a>
                <span>•</span>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFA834] transition-colors"
                >
                  LinkedIn
                </a>
                <span>•</span>
                <a
                  href={profile.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFA834] transition-colors"
                >
                  WhatsApp
                </a>
                <span>•</span>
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

          {/* Right Column: Signature Angled Shape + Portrait + Watermark + Rotating Badge (Col 5) */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-full max-w-[420px] sm:max-w-[460px] aspect-[4/5] flex items-end justify-center"
            >
              
              {/* Angled Golden-Orange Graphic Backdrop Shape */}
              <div 
                aria-hidden="true" 
                className="absolute inset-x-2 sm:inset-x-4 top-10 bottom-0 rounded-[3rem] bg-gradient-to-tr from-[#FF9514] via-[#FFA834] to-[#FFBD59] rotate-6 shadow-2xl overflow-hidden"
              >
                {/* Floating Handwritten Signature Watermark across the orange backdrop */}
                <div 
                  className="absolute inset-0 flex items-center justify-center font-signature text-white/35 text-5xl sm:text-6xl select-none pointer-events-none -rotate-12 translate-y-6"
                >
                  Sachin Bandebuche
                </div>
              </div>

              {/* Foreground Portrait Photo */}
              <div className="relative z-10 w-full h-[95%] overflow-hidden rounded-[2.5rem] flex items-end justify-center">
                <Image
                  src={profile.avatar || "/sachin-hero.jpg"}
                  alt="Sachin Bandebuche - Website Developer in Nagpur, Maharashtra"
                  width={500}
                  height={620}
                  priority
                  className="w-full h-full object-cover object-top filter contrast-105"
                  onError={() => setImgError(true)}
                />
              </div>

              {/* Rotating "CONTACT ME" Circular Badge (as in PDF) */}
              <a
                href="#specialties"
                aria-label="Scroll down to specialties"
                className="absolute -bottom-5 -right-3 sm:-right-6 z-20 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#111111] hover:bg-[#FFA834] text-white hover:text-black transition-all duration-300 shadow-2xl flex items-center justify-center group active:scale-95"
              >
                {/* Rotating SVG circular text */}
                <svg
                  className="absolute inset-0 w-full h-full animate-[spin_12s_linear_infinite]"
                  viewBox="0 0 100 100"
                >
                  <path
                    id="circlePath"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    fill="none"
                  />
                  <text className="text-[10px] font-mono tracking-[0.22em] uppercase font-bold fill-current">
                    <textPath xlinkHref="#circlePath">
                      • CONTACT ME • CONTACT ME • CONTACT ME
                    </textPath>
                  </text>
                </svg>

                {/* Center Down Arrow */}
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
