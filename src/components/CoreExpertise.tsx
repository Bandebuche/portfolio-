"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Smartphone, Layers, Globe, Code2, Palette, ShoppingBag, Send, CheckCircle2 } from "lucide-react";

export function CoreExpertise() {
  const [formData, setFormData] = useState({ name: "", contact: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.contact.trim()) return;

    const text = `Hi Sachin, I am ${formData.name.trim()} (${formData.contact.trim()}). Project Inquiry: ${
      formData.message.trim() || "Looking for Shopify AI / AI Agentic web development."
    }`;
    const whatsappUrl = `https://wa.me/919168727315?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    setFormData({ name: "", contact: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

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

          {/* Right 4 Columns: Dark Black Card with Quick Project Inquiry Form + Direct Contact */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="md:col-span-5 lg:col-span-4"
          >
            <div className="flex flex-col justify-between h-full p-6 sm:p-7 rounded-2xl bg-[#111111] text-white shadow-xl border border-white/10">
              
              {/* Top Header */}
              <div className="flex items-start justify-between gap-2 mb-5">
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-[#FFA834] uppercase font-sans block mb-1">
                    SAY HELLO!
                  </span>
                  <h3 className="text-xl font-bold font-display text-white">
                    Start a Project
                  </h3>
                </div>
                <a
                  href="mailto:sachinbandebuche@gmail.com"
                  aria-label="Send direct email"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#FFA834] text-[#FFA834] hover:text-[#111111] flex items-center justify-center transition-colors shrink-0"
                >
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>

              {/* Quick Inquiry Form */}
              <form onSubmit={handleInquirySubmit} className="space-y-3 font-sans mb-6">
                <div>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your Name *"
                    aria-label="Your Name"
                    className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-400 focus:border-[#FFA834] focus:bg-white/[0.1] focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    required
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    placeholder="WhatsApp / Email *"
                    aria-label="WhatsApp or Email"
                    className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-400 focus:border-[#FFA834] focus:bg-white/[0.1] focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <textarea
                    rows={2}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Project idea (Shopify, AI Agentic, WordPress)..."
                    aria-label="Project Details"
                    className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-400 focus:border-[#FFA834] focus:bg-white/[0.1] focus:outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFA834] hover:bg-white text-[#111111] px-4 py-3 text-xs sm:text-sm font-bold transition-all active:scale-[0.98] cursor-pointer"
                >
                  {submitted ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      <span>Opening WhatsApp...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Inquiry</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>

              {/* Direct Email & Phone Footer cleanly formatted (zero awkward wrapping) */}
              <div className="pt-4 border-t border-white/10">
                <a
                  href="mailto:sachinbandebuche@gmail.com"
                  className="text-xs sm:text-sm font-bold text-white hover:text-[#FFA834] transition-colors font-display block truncate"
                  title="sachinbandebuche@gmail.com"
                >
                  sachinbandebuche@gmail.com
                </a>
                <a
                  href="tel:+919168727315"
                  className="text-xs text-zinc-400 hover:text-white mt-1 font-sans block"
                >
                  +91 9168727315 • WhatsApp &amp; Direct Line
                </a>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
