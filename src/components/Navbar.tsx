"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Profile } from "@/types/portfolio";
import { ArrowUpRight, Menu, X, ChevronRight } from "lucide-react";

interface NavbarProps {
  profile: Profile;
}

export function Navbar({ profile }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const services = [
    { label: "Website Developer Nagpur", href: "/website-developer-nagpur" },
    { label: "WordPress Developer Nagpur", href: "/wordpress-developer-nagpur" },
    { label: "Shopify Developer Nagpur", href: "/shopify-developer-nagpur" },
    { label: "E-Commerce Development Nagpur", href: "/ecommerce-website-development-nagpur" },
    { label: "Website Design Cost (Pricing)", href: "/website-design-cost-nagpur" },
  ];

  const mainLinks = [
    { label: "Home", href: "/" },
    { label: "My Specialties", href: "/#specialties" },
    { label: "About Me", href: "/#about" },
    { label: "Experience & Resume", href: "/#details" },
    { label: "Recent Work", href: "/#portfolio" },
    { label: "All Production Systems (30+)", href: "/#all-projects" },
    { label: "Blog & Insights", href: "/#blog" },
    { label: "Pricing Plans", href: "/#pricing" },
    { label: "FAQs", href: "/#faq" },
    { label: "Contact", href: "/contact" },
  ];

  // Close drawer on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#FDF3EA]/90 backdrop-blur-md border-b border-black/[0.06] transition-colors duration-200 font-sans">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16 sm:h-20">
        
        {/* Left: Minimal Brand Mark matching PDF top-left */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 group transition-transform hover:opacity-90 shrink-0"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <circle cx="12" cy="12" r="11" fill="#111111" />
            <path d="M12 1A11 11 0 0 1 12 23V1Z" fill="#FFA834" />
          </svg>
          <span className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#111111] font-display uppercase">
            SACHIN
          </span>
        </Link>

        {/* Right: Clean PDF Header — ONLY "Let's Talk ↗" + Black Square Hamburger Menu Button */}
        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href={profile.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            title="Chat on WhatsApp: +91 9168727315"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#111111] hover:text-[#FFA834] px-2.5 sm:px-3 py-2 transition-colors font-sans"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          {/* Black Square Hamburger Button (all navigation lives cleanly inside here on mobile & desktop, matching PDF) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#111111] hover:bg-[#FFA834] text-white hover:text-[#111111] flex items-center justify-center transition-colors shadow-sm cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Unified Hamburger Drawer (Mobile, Tablet & Desktop) */}
      {menuOpen && (
        <div className="border-b border-black/10 bg-[#FDF3EA] px-4 sm:px-6 lg:px-8 py-6 shadow-2xl max-h-[82vh] overflow-y-auto">
          <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Main Page Sections */}
            <div className="md:col-span-6">
              <div className="text-xs font-bold uppercase tracking-wider text-[#FFA834] mb-3 font-display">
                Navigation
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {mainLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold text-[#111111] hover:bg-white hover:text-[#FFA834] transition-colors font-display"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 text-zinc-400" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Dedicated Services & Direct Contact */}
            <div className="md:col-span-6 flex flex-col justify-between gap-6 border-t md:border-t-0 md:border-l border-black/10 pt-5 md:pt-0 md:pl-8">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#FFA834] mb-3 font-display">
                  Web Development Services
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {services.map((svc) => (
                    <Link
                      key={svc.href}
                      href={svc.href}
                      onClick={() => setMenuOpen(false)}
                      className="px-3.5 py-2.5 rounded-xl bg-white/75 hover:bg-white text-xs sm:text-sm font-medium text-zinc-800 hover:text-black border border-black/5 hover:border-[#FFA834] transition-all"
                    >
                      {svc.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#111111] text-white p-5">
                <div>
                  <div className="text-xs text-[#FFA834] font-bold uppercase">Direct Contact</div>
                  <div data-allow-copy="true" className="text-sm font-bold font-display mt-0.5">+91 9168727315</div>
                  <div data-allow-copy="true" className="text-xs text-zinc-400 break-all">sachinbandebuche@gmail.com</div>
                </div>
                <a
                  href={profile.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFA834] hover:bg-white text-[#111111] px-4 py-2.5 text-xs font-bold transition-colors"
                >
                  <span>WhatsApp Chat</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
