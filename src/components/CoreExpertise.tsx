"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Smartphone, Palette, Globe, Layers, Code2, ShoppingBag, Mail } from "lucide-react";

export function CoreExpertise() {
  const specialties = [
    {
      id: "responsive-apps",
      icon: <Smartphone className="h-6 w-6 text-zinc-800" />,
      title: "Mobile Apps & Web",
      description: "Mobile-first, responsive web apps with sub-second page loads and fluid touch interactions.",
      href: "/website-developer-nagpur",
    },
    {
      id: "ui-ux",
      icon: <Palette className="h-6 w-6 text-zinc-800" />,
      title: "UI/UX & Frontend",
      description: "Clean modern design systems, wireframes, and high-conversion landing page layouts.",
      href: "/website-developer-nagpur",
    },
    {
      id: "web-dev",
      icon: <Globe className="h-6 w-6 text-zinc-800" />,
      title: "Website Development",
      description: "Clean code architecture, zero-bloat codebases, and 100/100 Core Web Vitals performance.",
      href: "/website-developer-nagpur",
    },
    {
      id: "nextjs",
      icon: <Layers className="h-6 w-6 text-zinc-800" />,
      title: "Next.js & React Apps",
      description: "Server-side rendering, App Router, edge functions, and scalable full-stack web applications.",
      href: "/website-developer-nagpur",
    },
    {
      id: "wordpress",
      icon: <Code2 className="h-6 w-6 text-zinc-800" />,
      title: "WordPress Development",
      description: "Custom lightweight WordPress themes, WooCommerce stores, and client-friendly admin panels.",
      href: "/wordpress-developer-nagpur",
    },
    {
      id: "shopify",
      icon: <ShoppingBag className="h-6 w-6 text-zinc-800" />,
      title: "Shopify & E-Commerce",
      description: "Custom storefronts, high-converting checkout funnels, inventory sync, and payment gateways.",
      href: "/shopify-developer-nagpur",
    },
  ];

  return (
    <section id="specialties" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-[#FDF8F3] text-[#111111]">
      
      {/* Section Header: Label + Signature Headline + Description */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
        <div>
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#FFA834] block mb-2 font-display">
            Services
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] font-display">
            <span className="relative inline-block mr-1">
              <span className="absolute bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2 w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-[#FFA834] -z-0" />
              <span className="relative z-10">M</span>
            </span>y specialties
          </h2>
        </div>

        <p className="text-sm sm:text-base text-zinc-600 max-w-md leading-relaxed font-normal">
          Engineering modern Next.js web applications, responsive WordPress portals, and conversion-focused Shopify stores designed to rank and scale.
        </p>
      </div>

      {/* Grid of Specialty Cards (Matching PDF layout) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        
        {/* 6 Specialty Cards */}
        {specialties.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
          >
            <Link
              href={item.href}
              className="group relative flex flex-col justify-between h-full p-7 rounded-3xl bg-white border border-black/[0.06] hover:border-[#FFA834] shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div>
                {/* Minimalist icon in rounded box */}
                <div className="w-12 h-12 rounded-2xl bg-[#FDF8F3] border border-black/5 flex items-center justify-center mb-6 group-hover:bg-[#FFA834]/15 transition-colors">
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-[#111111] font-display mb-2 group-hover:text-[#FFA834] transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-zinc-500 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>

              {/* Bottom Arrow Indicator */}
              <div className="mt-8 flex justify-end">
                <span className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center text-zinc-400 group-hover:border-black group-hover:bg-[#111111] group-hover:text-white transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}

        {/* The Signature Dark Black "SAY HELLO!" Card (as in PDF) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.35 }}
          className="md:col-span-2 lg:col-span-1 xl:col-span-2"
        >
          <a
            href="mailto:sachinbandebuche@gmail.com"
            className="group relative flex flex-col justify-between h-full p-8 rounded-3xl bg-[#111111] hover:bg-black text-white shadow-xl transition-all duration-300 overflow-hidden"
          >
            {/* Top Right Big Golden Arrow */}
            <div className="flex justify-between items-start">
              <span className="text-xs font-mono font-bold tracking-widest text-[#FFA834] uppercase">
                SAY HELLO!
              </span>
              <div className="w-12 h-12 rounded-full bg-white/10 group-hover:bg-[#FFA834] text-[#FFA834] group-hover:text-[#111111] flex items-center justify-center transition-colors">
                <ArrowUpRight className="w-6 h-6" />
              </div>
            </div>

            {/* Main Email & Phone */}
            <div className="mt-12 sm:mt-16">
              <span className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white block font-display break-all hover:text-[#FFA834] transition-colors">
                sachinbandebuche@gmail.com
              </span>
              <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-mono">
                +91 9168727315 • WhatsApp & Direct Line
              </p>
            </div>
          </a>
        </motion.div>

      </div>

    </section>
  );
}
