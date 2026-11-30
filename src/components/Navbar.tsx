"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Profile } from "@/types/portfolio";
import { ArrowUpRight, Menu, X, ChevronDown, Sparkles } from "lucide-react";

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
    <header className="fixed top-0 left-0 w-full z-50 bg-[#FDF8F3]/90 backdrop-blur-md border-b border-black/[0.06] transition-colors duration-200">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-20">
        
        {/* Brand Logo: Clean modern display uppercase with orange circle accent */}
        <Link
          href="/"
          className="flex items-center gap-2 group transition-transform hover:opacity-95"
        >
          <div className="flex items-center">
            <span className="text-xl sm:text-2xl font-black tracking-tight text-[#111111] font-display uppercase">
              SACHIN<span className="text-[#FFA834]">.</span>
            </span>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-black/10 bg-black/[0.03] px-2.5 py-0.5 text-[11px] font-sans text-zinc-600 font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Nagpur, IN
          </span>
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-2">
          <Link
            href="/"
            className="px-3.5 py-2 text-sm font-medium tracking-wide text-zinc-800 hover:text-black hover:bg-black/[0.04] rounded-full transition-colors"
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
              className="inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium tracking-wide text-zinc-800 hover:text-black hover:bg-black/[0.04] rounded-full transition-colors"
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
                      className="block px-3.5 py-2.5 text-xs font-medium text-zinc-700 hover:text-black hover:bg-[#FDF8F3] rounded-xl transition-colors"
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
            className="px-3.5 py-2 text-sm font-medium tracking-wide text-zinc-800 hover:text-black hover:bg-black/[0.04] rounded-full transition-colors"
          >
            About
          </Link>

          <Link
            href="/#details"
            className="px-3.5 py-2 text-sm font-medium tracking-wide text-zinc-800 hover:text-black hover:bg-black/[0.04] rounded-full transition-colors"
          >
            Details
          </Link>

          <Link
            href="/#portfolio"
            className="px-3.5 py-2 text-sm font-medium tracking-wide text-zinc-800 hover:text-black hover:bg-black/[0.04] rounded-full transition-colors"
          >
            Work (35+)
          </Link>

          <Link
            href="/website-design-cost-nagpur"
            className="px-3.5 py-2 text-sm font-medium tracking-wide text-zinc-800 hover:text-black hover:bg-black/[0.04] rounded-full transition-colors"
          >
            Pricing
          </Link>

          <Link
            href="/contact"
            className="px-3.5 py-2 text-sm font-medium tracking-wide text-zinc-800 hover:text-black hover:bg-black/[0.04] rounded-full transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* Right Action Cluster: "Let's Talk ↗" Pill Button */}
        <div className="flex items-center gap-3">
          <a
            href={profile.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            title="Chat on WhatsApp: +91 9168727315"
            className="inline-flex items-center gap-2 rounded-full bg-[#111111] hover:bg-[#FFA834] text-white hover:text-[#111111] px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 shadow-sm active:scale-95"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="lg:hidden p-2 rounded-full border border-black/10 bg-white text-zinc-800 hover:text-black shadow-sm"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-black/10 bg-[#FDF8F3] px-5 pt-3 pb-6 shadow-xl">
          <div className="flex flex-col space-y-1.5">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-sm font-medium text-zinc-800 hover:text-black rounded-lg"
            >
              Home
            </Link>

            <div className="pt-2 pb-1 px-3 text-xs font-semibold text-[#FFA834] uppercase tracking-wider">
              Specialties in Nagpur:
            </div>
            {services.map((svc) => (
              <Link
                key={svc.href}
                href={svc.href}
                onClick={() => setMobileMenuOpen(false)}
                className="pl-5 pr-3 py-1.5 text-xs font-medium text-zinc-600 hover:text-black rounded-lg"
              >
                • {svc.label}
              </Link>
            ))}

            <div className="pt-2 border-t border-black/10 space-y-1">
              <Link
                href="/#about"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-zinc-800 hover:text-black rounded-lg"
              >
                About Sachin
              </Link>
              <Link
                href="/#details"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-zinc-800 hover:text-black rounded-lg"
              >
                All Details & Resume
              </Link>
              <Link
                href="/#portfolio"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-zinc-800 hover:text-black rounded-lg"
              >
                Recent Work (35+ Deployments)
              </Link>
              <Link
                href="/website-design-cost-nagpur"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-zinc-800 hover:text-black rounded-lg"
              >
                Pricing & Cost Guide
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-zinc-800 hover:text-black rounded-lg"
              >
                Contact & Office Details
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
