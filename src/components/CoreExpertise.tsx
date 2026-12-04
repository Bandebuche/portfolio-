"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Smartphone, Layers, Globe, Code2, Palette, ShoppingBag } from "lucide-react";
import { StartProjectCard } from "./StartProjectCard";

export function CoreExpertise() {

  const specialties = [
    {
      id: "responsive-apps",
      icon: <Smartphone className="h-5 w-5 text-[#111111]" />,
      title: "Mobile Apps\n& Web",
      description: "Mobile-first web platforms built for sub-second speed.",
      href: "/website-developer-nagpur",
    },
    {
      id: "ui-ux",
      icon: <Palette className="h-5 w-5 text-[#111111]" />,
      title: "UI/UX\ndesign",
      description: "Clean user flows and conversion-ready visual layouts.",
      href: "/website-developer-nagpur",
    },
    {
      id: "web-dev",
      icon: <Globe className="h-5 w-5 text-[#111111]" />,
      title: "Website\ndevelopment",
      description: "Zero-bloat websites engineered for Google Core Web Vitals.",
      href: "/website-developer-nagpur",
    },
    {
      id: "ai-agentic",
      icon: <Layers className="h-5 w-5 text-[#111111]" />,
      title: "AI Agentic\nDeveloper",
      description: "Autonomous AI workflows, multi-agent systems & modern web apps.",
      href: "/website-developer-nagpur",
    },
    {
      id: "wordpress",
      icon: <Code2 className="h-5 w-5 text-[#111111]" />,
      title: "WordPress\ndevelopment",
      description: "Lightweight custom business portals with easy editing.",
      href: "/wordpress-developer-nagpur",
    },
    {
      id: "shopify",
      icon: <ShoppingBag className="h-5 w-5 text-[#111111]" />,
      title: "Shopify &\nE-Commerce",
      description: "High-converting D2C stores with UPI and Razorpay.",
      href: "/shopify-developer-nagpur",
    },
  ];

  return (
    <section id="specialties" className="w-full bg-white text-[#111111] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div>
            <span className="text-sm sm:text-base font-bold text-[#FFA834] block mb-2 font-display">
              Services
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111111] font-display">
              <span className="relative inline-block">
                <span className="absolute bottom-0.5 sm:bottom-1 -left-1.5 w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-[#FFA834] z-0" />
                <span className="relative z-10">M</span>
              </span>y specialties
            </h2>
          </div>

          <p className="text-sm sm:text-base text-zinc-600 max-w-md leading-relaxed font-sans font-normal">
            Crafting custom WordPress portals, autonomous AI Agentic Developer web apps, and high-converting Shopify e-commerce stores for Nagpur &amp; global brands.
          </p>
        </div>

        {/* Asymmetric Bento Layout: 6 Specialty Tiles (Col 8) + Quick Inquiry Black Form Card (Col 4) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Left 8 Columns: 6 Specialty Tiles */}
          <div className="md:col-span-7 lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {specialties.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <Link
                  href={item.href}
                  className="group flex flex-col justify-between h-full p-6 rounded-2xl bg-[#F7F7F7] hover:bg-white border border-transparent hover:border-[#FFA834] hover:shadow-xl transition-all duration-300"
                >
                  <div>
                    <div className="w-11 h-11 rounded-full bg-white shadow-sm flex items-center justify-center mb-8 group-hover:bg-[#FFA834]/15 transition-colors">
                      {item.icon}
                    </div>

                    <h3 className="text-lg font-bold text-[#111111] font-display whitespace-pre-line leading-snug group-hover:text-[#FFA834] transition-colors">
                      {item.title}
                    </h3>
                  </div>

                  <div className="mt-6 flex items-end justify-between gap-2">
                    <span className="text-xs text-zinc-500 font-sans line-clamp-2">
                      {item.description}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#111111] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Right 4 Columns: Reusable Active Project Inquiry Card -> Cloudflare D1 Leads Inbox */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="md:col-span-5 lg:col-span-4"
          >
            <StartProjectCard sourcePage="Home - Start a Project" />
          </motion.div>

        </div>

      </div>
    </section>
  );
}
