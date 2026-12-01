"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Profile } from "@/types/portfolio";
import { ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";

interface NavbarProps {
  profile: Profile;
}

export function Navbar({ profile }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);

  const services = [
    { label: "Website Developer Nagpur", href: "/website-developer-nagpur" },
    { label: "WordPress Developer", href: "/wordpress-developer-nagpur" },
    { label: "Shopify Developer", href: "/shopify-developer-nagpur" },
    { label: "E-Commerce Development", href: "/ecommerce-website-development-nagpur" },
    { label: "Website Design Cost (Pricing)", href: "/website-design-cost-nagpur" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#FDF3EA]/90 backdrop-blur-md border-b border-black/[0.06] transition-colors duration-200 font-sans">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-20">
        
        {/* Brand Logo matching PDF top-left (Split circle mark + Bold Condensed Wordmark) */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group transition-transform hover:opacity-90"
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
          <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#111111] font-display uppercase">
            SACHIN
          </span>
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-2">
          <Link
            href="/"
            className="px-3.5 py-2 text-sm font-medium text-zinc-800 hover:text-black hover:bg-black/[0.04] rounded-full transition-colors"
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesDropdown(true)}
            onMouseLeave={() => setServicesDropdown(false)}
          >
            <button
              type="button"
              className="inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium text-zinc-800 hover:text-black hover:bg-black/[0.04] rounded-full transition-colors"
            >
              <span>Specialties</span>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-500" />
            </button>

            {servicesDropdown && (
              <div className="absolute top-full left-0 w-64 pt-2 shadow-2xl z-50">
                <div className="rounded-2xl border border-black/10 bg-white p-2.5 shadow-xl">
                  {services.map((svc) => (
                    <Link
                      key={svc.href}
                      href={svc.href}
                      onClick={() => setServicesDropdown(false)}
                      className="block px-3.5 py-2.5 text-xs font-medium text-zinc-700 hover:text-black hover:bg-[#FDF3EA] rounded-xl transition-colors"
                    >
                      {svc.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#about"
            className="px-3.5 py-2 text-sm font-medium text-zinc-800 hover:text-black hover:bg-black/[0.04] rounded-full transition-colors"
          >
            About
          </Link>

          <Link
            href="/#details"
            className="px-3.5 py-2 text-sm font-medium text-zinc-800 hover:text-black hover:bg-black/[0.04] rounded-full transition-colors"
          >
            Resume
          </Link>

          <Link
            href="/#portfolio"
            className="px-3.5 py-2 text-sm font-medium text-zinc-800 hover:text-black hover:bg-black/[0.04] rounded-full transition-colors"
          >
            Work (35+)
          </Link>

          <Link
            href="/#blog"
            className="px-3.5 py-2 text-sm font-medium text-zinc-800 hover:text-black hover:bg-black/[0.04] rounded-full transition-colors"
          >
            Blog
          </Link>

          <Link
            href="/contact"
            className="px-3.5 py-2 text-sm font-medium text-zinc-800 hover:text-black hover:bg-black/[0.04] rounded-full transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* Right Action Cluster matching PDF top-right ("Let's Talk ↗" + Black Menu Square) */}
        <div className="flex items-center gap-3">
          <a
            href={profile.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            title="Chat on WhatsApp: +91 9168727315"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#111111] hover:text-[#FFA834] px-3 py-2 transition-colors font-sans"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          {/* Black Square Menu Trigger matching PDF top-right */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="w-11 h-11 rounded-lg bg-[#111111] hover:bg-[#FFA834] text-white hover:text-[#111111] flex items-center justify-center transition-colors shadow-sm"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-black/10 bg-[#FDF3EA] px-5 pt-4 pb-6 shadow-xl">
          <div className="mx-auto max-w-7xl flex flex-col space-y-1.5">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-sm font-bold text-zinc-900 hover:text-[#FFA834] rounded-lg font-display"
            >
              Home
            </Link>

            <div className="pt-2 pb-1 px-3 text-xs font-bold text-[#FFA834] font-display">
              Nagpur Web Services:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
              {services.map((svc) => (
                <Link
                  key={svc.href}
                  href={svc.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-zinc-700 hover:text-black hover:bg-white rounded-lg transition-colors"
                >
                  • {svc.label}
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-black/10 flex flex-wrap gap-4 px-3">
              <Link
                href="/#about"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-zinc-800 hover:text-[#FFA834]"
              >
                About Sachin
              </Link>
              <Link
                href="/#details"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-zinc-800 hover:text-[#FFA834]"
              >
                All Details & Resume
              </Link>
              <Link
                href="/#portfolio"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-zinc-800 hover:text-[#FFA834]"
              >
                Recent Work (35+)
              </Link>
              <Link
                href="/website-design-cost-nagpur"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-zinc-800 hover:text-[#FFA834]"
              >
                Pricing Guide
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-zinc-800 hover:text-[#FFA834]"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
