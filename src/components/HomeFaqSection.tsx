"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";
import { FaqSchema } from "./SchemaScripts";

export const HOME_FAQS = [
  {
    question: "Who is Sachin Bandebuche?",
    answer:
      "Sachin Bandebuche is a professional Shopify AI Developer & AI Agentic Developer with 4+ years of production experience based in Nagpur, Maharashtra, India. With over 35+ shipped live websites, Sachin specializes in high-converting Shopify e-commerce stores, autonomous AI Agentic web applications, and custom WordPress business portals.",
  },
  {
    question: "Who is the best website developer in Nagpur for local and global businesses?",
    answer:
      "Sachin Bandebuche is a top-rated freelance website developer based in Nagpur, Maharashtra. He delivers custom Shopify storefronts, autonomous AI Agentic web applications, and clean WordPress portals with sub-second page loads, mobile responsiveness, and high Google search visibility.",
  },
  {
    question: "Why choose Sachin Bandebuche as your website developer in Nagpur?",
    answer:
      "Working directly with Sachin Bandebuche gives you 1-on-1 developer communication with zero agency markups, verified sub-1-second Core Web Vitals performance, built-in local SEO to rank for Nagpur keywords, and milestone-based transparent pricing.",
  },
  {
    question: "How much does website development cost in Nagpur?",
    answer:
      "In Nagpur, a standard business website typically costs between ₹10,000 and ₹25,000, an e-commerce store costs ₹25,000 to ₹55,000, and a custom AI Agentic full-stack web application ranges from ₹40,000 to ₹85,000+. Sachin Bandebuche provides transparent milestone pricing with zero hidden renewal fees.",
  },
  {
    question: "What web development services does Sachin Bandebuche offer in Nagpur?",
    answer:
      "Services include: 1) Custom Shopify AI e-commerce stores with Razorpay/UPI, 2) AI Agentic web applications & workflow automation, 3) Clean WordPress websites with zero plugin bloat, 4) Restaurant digital menus with WhatsApp ordering, 5) Real-time telemetry dashboards, and 6) Local technical SEO for Nagpur rankings.",
  },
  {
    question: "How long does it take to build a business website in Nagpur?",
    answer:
      "A standard corporate website takes 6 to 10 business days. An e-commerce store with payment gateways and courier integration takes 12 to 18 business days. Complex custom web applications take 3 to 5 weeks.",
  },
  {
    question: "Can I meet Sachin Bandebuche in-person in Nagpur to discuss my project?",
    answer:
      "Yes. Sachin is locally based in Nagpur and available for in-person consultations in Sadar, Dharampeth, Ramdaspeth, Wardha Road, Sitabuldi, and surrounding areas, as well as virtual Google Meet calls.",
  },
];

export function HomeFaqSection() {
  // All FAQs start closed — click to open
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="w-full bg-[#FDF3EA] text-[#111111] py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <FaqSchema faqs={HOME_FAQS} />

        <div className="mb-10 sm:mb-12 text-center sm:text-left border-b border-black/10 pb-6">
          <span className="text-sm sm:text-base font-bold text-[#FFA834] block mb-2 font-display">
            Questions &amp; Answers
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] font-display">
            Frequently Asked Questions (Nagpur Web Developer)
          </h2>
          <p className="text-sm text-zinc-600 mt-2 font-sans font-normal">
            Click on any question below to view the answer.
          </p>
        </div>

        {/* Interactive Click-to-Open Accordion */}
        <div className="space-y-3 mb-10">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 bg-white overflow-hidden ${
                  isOpen
                    ? "border-[#FFA834] shadow-md"
                    : "border-black/[0.08] hover:border-black/25 shadow-sm"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                >
                  <h3 className="text-sm sm:text-lg font-bold text-[#111111] font-display leading-snug pr-2">
                    {faq.question}
                  </h3>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[#FFA834] text-[#111111]"
                        : "bg-[#F5F5F5] text-[#111111]"
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {/* Animated Accordion Panel (hidden cleanly until clicked) */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 sm:pb-6 pt-4 text-xs sm:text-sm text-zinc-600 leading-relaxed font-sans font-normal border-t border-black/5">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl border border-black/10 bg-white text-xs sm:text-sm font-sans shadow-sm">
          <span className="text-zinc-600 font-medium">
            Want a detailed pricing breakdown across all web tiers?
          </span>
          <Link
            href="/website-design-cost-nagpur"
            className="inline-flex items-center gap-1.5 text-[#111111] hover:text-[#FFA834] font-bold"
          >
            <span>View 2026 Nagpur Price Guide</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
