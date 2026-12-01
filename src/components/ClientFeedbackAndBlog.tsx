"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function ClientFeedbackAndBlog() {
  const testimonials = [
    {
      id: "fruffles",
      quote:
        "Sachin redesigned our dessert ordering platform with lightning-fast speeds and high conversion. Our online pickup and delivery orders increased significantly within weeks.",
      author: "Piyush Bhandari",
    },
    {
      id: "adinath-katkar",
      quote:
        "Sachin delivered an intelligent web platform with seamless automation and clean design. Very responsive communication, strong technical execution, and reliable delivery.",
      author: "Adinath Katkar",
    },
    {
      id: "digital-azadi",
      quote:
        "The Support Desk and SLA Dashboard streamlined hundreds of daily student tickets into an organized Kanban queue. The Google Sheets bidirectional sync works flawlessly.",
      author: "Sandeep Bhansali",
    },
  ];

  const techPartners = [
    "AI Agentic",
    "Shopify",
    "WordPress",
    "React",
    "Tailwind",
    "Vercel",
  ];

  const blogPosts = [
    {
      id: "cost-guide",
      title: "Website Design Cost in Nagpur: 2026 Complete Pricing Guide",
      category: "Pricing",
      date: "Nov 2026",
      href: "/website-design-cost-nagpur",
      image: "/blog/cost-guide.jpg",
      staggered: false,
    },
    {
      id: "ai-agentic-arch",
      title: "Why AI Agentic Architecture Beats Legacy Templates for Speed",
      category: "AI Agentic",
      date: "Nov 2026",
      href: "/website-developer-nagpur",
      image: "/blog/nextjs-architecture.jpg",
      staggered: true,
    },
    {
      id: "shopify-store",
      title: "How to Build a High-Converting Shopify Store for Local Brands",
      category: "E-Commerce",
      date: "Nov 2026",
      href: "/shopify-developer-nagpur",
      image: "/blog/shopify-ecommerce.jpg",
      staggered: false,
    },
    {
      id: "seo-rankings",
      title: "Core Web Vitals & Local SEO: Ranking First on Google in Nagpur",
      category: "SEO Growth",
      date: "Nov 2026",
      href: "/wordpress-developer-nagpur",
      image: "/blog/seo-growth.jpg",
      staggered: true,
    },
  ];

  const pricingTiers = [
    {
      name: "Basic",
      rate: "₹12,000",
      duration: "7-10 Days",
      subtitle: "5-page mobile business site",
      href: "https://wa.me/919168727315?text=Hi%20Sachin,%20I%20am%20interested%20in%20the%20Basic%20Website%20Tier",
    },
    {
      name: "Premium",
      rate: "₹25,000",
      duration: "2 Weeks",
      subtitle: "Custom WordPress / CMS portal",
      href: "https://wa.me/919168727315?text=Hi%20Sachin,%20I%20am%20interested%20in%20the%20Premium%20Website%20Tier",
    },
    {
      name: "Platinum",
      rate: "₹45,000+",
      duration: "3-4 Weeks",
      subtitle: "Shopify AI store or AI Agentic web app",
      href: "https://wa.me/919168727315?text=Hi%20Sachin,%20I%20am%20interested%20in%20the%20Platinum%20Custom%20Tier",
    },
  ];

  return (
    <section className="w-full bg-white text-[#111111] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* 1. Client Feedback Row matching PDF Page 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 mb-20">
          
          {/* Left Headline */}
          <div className="lg:col-span-3">
            <span className="text-sm sm:text-base font-bold text-[#FFA834] block mb-2 font-display">
              Testimonial
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] font-display leading-[1.08]">
              <span className="relative inline-block">
                <span className="absolute bottom-0.5 -left-1.5 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#FFA834] z-0" />
                <span className="relative z-10">C</span>
              </span>lient
              <br />
              feedback
            </h2>
          </div>

          {/* 3 Feedback Columns */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="flex flex-col justify-between"
              >
                <div>
                  <span className="text-5xl font-serif font-black text-[#111111] leading-none block mb-3">
                    &ldquo;
                  </span>
                  <p className="text-sm text-[#111111]/85 leading-relaxed font-sans font-normal mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-6 h-[1.5px] bg-black/70" />
                  <h3 className="text-sm font-bold text-[#111111] font-display">
                    {t.author}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

        {/* Subtle Brand / Stack Logo Strip matching PDF Page 3 */}
        <div className="py-10 border-t border-b border-black/[0.08] flex flex-wrap items-center justify-center sm:justify-between gap-6 sm:gap-10 mb-20 sm:mb-24 px-2">
          {techPartners.map((name, pIdx) => (
            <span
              key={pIdx}
              className="text-lg sm:text-xl font-bold text-zinc-400 hover:text-[#111111] transition-colors font-display tracking-tight"
            >
              {name}
            </span>
          ))}
        </div>

        {/* 2. Blog Posts matching PDF Page 3 (Centered Title + Staggered 4-Column Portrait Photo Cards) */}
        <div id="blog" className="mb-24">
          <div className="text-center mb-14">
            <span className="text-sm sm:text-base font-bold text-[#FFA834] block mb-2 font-display">
              Blog
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111111] font-display">
              My bl<span className="relative inline-block"><span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#FFA834] z-0" /><span className="relative z-10">o</span></span>g post
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 items-start">
            {blogPosts.map((post, bIdx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: bIdx * 0.08 }}
                className={post.staggered ? "lg:mt-10" : ""}
              >
                <Link
                  href={post.href}
                  className="group block"
                >
                  {/* Vertical Portrait Photo matching PDF Page 3 */}
                  <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#F5F5F5] mb-4 shadow-sm">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Clean DM Sans Metadata with Orange Bullet */}
                  <div className="flex items-center gap-2 text-xs text-zinc-500 font-sans font-medium mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFA834]" />
                    <span>{post.category}</span>
                    <span className="text-[#FFA834]">•</span>
                    <span>{post.date}</span>
                  </div>

                  {/* Bold Syne Display Title + Right Launch Arrow */}
                  <div className="flex items-end justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#111111] font-display leading-snug group-hover:text-[#FFA834] transition-colors">
                      {post.title}
                    </h3>
                    <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-[#111111] shrink-0 mb-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3. Pricing Section ("Stay chill and pick your plan" — PDF Page 3 bottom & Page 4 top) */}
        <div id="pricing" className="pt-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-sm sm:text-base font-bold text-[#FFA834] block mb-2 font-display">
                Pricing
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111111] font-display leading-tight">
                Stay chill and
                <br />
                pick your p<span className="relative inline-block"><span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#FFA834] z-0" /><span className="relative z-10">l</span></span>an
              </h2>
            </div>

            <a
              href="https://wa.me/919168727315?text=Hi%20Sachin,%20I%20want%20to%20discuss%20a%20custom%20website%20project"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#111111] hover:bg-[#FFA834] text-white hover:text-[#111111] px-6 py-3.5 text-xs sm:text-sm font-semibold transition-all shadow-sm active:scale-95 shrink-0 font-sans"
            >
              <span>Contact For Custom Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
            {pricingTiers.map((tier, pIdx) => (
              <motion.a
                key={pIdx}
                href={tier.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: pIdx * 0.08 }}
                className="group rounded-2xl p-8 bg-[#F7F7F7] hover:bg-white border border-transparent hover:border-[#FFA834] hover:shadow-xl transition-all duration-300 flex flex-col justify-between min-h-[180px]"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm font-medium text-zinc-500 font-sans">
                    {tier.name}
                  </span>
                  <span className="text-base font-bold text-[#FFA834] font-display">
                    {tier.rate}
                  </span>
                </div>

                <div className="flex items-end justify-between gap-4">
                  <div>
                    <div className="text-2xl sm:text-3xl font-bold text-[#111111] font-display">
                      {tier.duration}
                    </div>
                    <div className="text-xs text-zinc-500 mt-1 font-sans">
                      {tier.subtitle}
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-[#111111] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
