"use client";

import React from "react";
import Link from "next/link";
import { Profile } from "@/types/portfolio";
import { ArrowUpRight, ArrowUp, MapPin, Phone, Mail, MessageSquare } from "lucide-react";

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
    <footer className="w-full bg-[#FDF8F3] pt-10 pb-8 px-4 sm:px-6 lg:px-8">
      {/* Outer Dark Container (matching PDF Page 4 layout) */}
      <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#111111] text-white p-8 sm:p-14 lg:p-16 relative overflow-hidden shadow-2xl">
        
        {/* Top & Middle Grid: Headline on left, Contact Cards on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-16 relative z-10">
          
          {/* Left Column: "Let's work together" */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-display leading-[1.05] mb-6">
                L<span className="relative inline-block"><span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#FFA834] -z-0" /><span className="relative z-10">e</span></span>t&apos;s work
                <br />
                together
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 max-w-md font-normal leading-relaxed">
                Based in Nagpur, Maharashtra, India. Available for freelance business websites, Next.js web applications, and Shopify stores worldwide.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-4 mt-8 pt-6 border-t border-white/10 text-xs sm:text-sm font-medium text-zinc-300">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFA834] transition-colors"
              >
                GitHub (30+ Repos)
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
          </div>

          {/* Right Column: Two prominent black contact cards */}
          <div className="lg:col-span-6 flex flex-col justify-center gap-5">
            {/* Card 1: Email */}
            <a
              href="mailto:sachinbandebuche@gmail.com"
              className="group p-7 rounded-3xl bg-white/[0.04] hover:bg-[#FFA834] hover:text-black border border-white/10 transition-all duration-300 flex items-center justify-between"
            >
              <div>
                <span className="text-xs font-mono font-medium text-zinc-400 group-hover:text-zinc-800 uppercase tracking-wider block mb-1.5">
                  Looking for a website developer?
                </span>
                <span className="text-base sm:text-lg font-bold font-display text-white group-hover:text-black break-all">
                  sachinbandebuche@gmail.com
                </span>
              </div>
              <div className="w-10 h-10 rounded-full border border-white/15 group-hover:border-black flex items-center justify-center shrink-0 ml-4">
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>

            {/* Card 2: Phone / WhatsApp */}
            <a
              href={profile.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-7 rounded-3xl bg-white/[0.04] hover:bg-[#FFA834] hover:text-black border border-white/10 transition-all duration-300 flex items-center justify-between"
            >
              <div>
                <span className="text-xs font-mono font-medium text-zinc-400 group-hover:text-zinc-800 uppercase tracking-wider block mb-1.5">
                  Want a direct call or WhatsApp chat?
                </span>
                <span className="text-base sm:text-lg font-bold font-display text-white group-hover:text-black">
                  +91 9168727315
                </span>
              </div>
              <div className="w-10 h-10 rounded-full border border-white/15 group-hover:border-black flex items-center justify-center shrink-0 ml-4">
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          </div>

        </div>

        {/* Giant Stylized Watermark (as in PDF Page 4: "MARK HENRY") */}
        <div className="relative py-6 select-none pointer-events-none border-t border-b border-white/10 text-center overflow-hidden">
          <span className="text-4xl sm:text-7xl md:text-8xl lg:text-[10rem] font-black uppercase tracking-tighter text-white/[0.07] whitespace-nowrap block font-display leading-none">
            SACHIN BANDEBUCHE
          </span>
        </div>

        {/* Bottom Bar: Copyright on left, Back to Top on right */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-zinc-400 relative z-10">
          <div>
            © {new Date().getFullYear()} Sachin Bandebuche. All Rights Reserved. • Website Developer in Nagpur, Maharashtra.
          </div>

          <div className="flex items-center gap-6">
            <Link href="/llms.txt" className="hover:text-white transition-colors">
              llms.txt
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">
              sitemap.xml
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-[#FFA834] transition-colors cursor-pointer font-bold"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
