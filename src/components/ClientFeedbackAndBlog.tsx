"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Quote } from "lucide-react";

export function ClientFeedbackAndBlog() {
  const testimonials = [
    {
      id: "fruffles",
      quote:
        "Sachin redesigned our dessert ordering platform with lightning-fast speeds and high conversion. Our online pickup and delivery orders increased significantly within weeks.",
      author: "Piyush Bhandari",
      role: "Founder, Fruffles Desserts Nagpur",
    },
    {
      id: "justfarm",
      quote:
        "The A2 dairy subscription platform built by Sachin gave our farm direct-to-consumer reach. Customers love the smooth daily scheduling and mobile checkout experience.",
      author: "Gajanan Kale",
      role: "Managing Director, Just Farm Dairy",
    },
    {
      id: "digital-azadi",
      quote:
        "The Support Desk and SLA Dashboard streamlined hundreds of daily student tickets into an organized Kanban queue. The Google Sheets bidirectional sync works flawlessly.",
      author: "Sandeep Bhansali",
      role: "Founder, Digital Azadi Community",
    },
  ];

  const techPartners = [
    { name: "Next.js", label: "Next.js 14 App Router" },
    { name: "React", label: "React 18" },
    { name: "WordPress", label: "Custom WordPress" },
    { name: "Shopify", label: "Shopify Liquid" },
    { name: "Tailwind CSS", label: "Tailwind CSS" },
    { name: "TypeScript", label: "TypeScript" },
    { name: "Vercel", label: "Vercel Edge" },
    { name: "Google Cloud", label: "Google Cloud APIs" },
  ];

  const blogPosts = [
    {
      id: "cost-guide",
      title: "Website Design Cost in Nagpur (2026 Complete Pricing Guide)",
      category: "Pricing & Strategy",
      date: "Nov 2026",
      href: "/website-design-cost-nagpur",
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "nextjs-vs-wp",
      title: "Why Modern Next.js Beats Traditional WordPress for High-Traffic Websites",
      category: "Architecture",
      date: "Nov 2026",
      href: "/website-developer-nagpur",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "shopify-store",
      title: "How to Build a High-Converting Shopify Store for Local & D2C Brands",
      category: "E-Commerce",
      date: "Nov 2026",
      href: "/shopify-developer-nagpur",
      image: "https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "seo-rankings",
      title: "Core Web Vitals & Local SEO: How to Rank #1 on Google in Nagpur",
      category: "SEO & Growth",
      date: "Nov 2026",
      href: "/wordpress-developer-nagpur",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    },
  ];

  const pricingTiers = [
    {
      name: "Starter Tier",
      rate: "₹12,000",
      altRate: "$150",
      hours: "1-2 Weeks",
      subtitle: "5-page fast business brochure site",
      features: [
        "Mobile-First Responsive Layout",
        "WhatsApp Direct Integration",
        "Google Search Console & Local SEO",
        "Sub-Second Load Time (100 Core Web Vitals)",
      ],
      href: "https://wa.me/919168727315?text=Hi%20Sachin,%20I%20am%20interested%20in%20the%20Starter%20Tier",
    },
    {
      name: "Growth Tier",
      rate: "₹25,000",
      altRate: "$300",
      hours: "2-3 Weeks",
      subtitle: "Custom business portal or WordPress CMS",
      popular: true,
      features: [
        "Custom UI/UX Design System",
        "Client Admin Panel to Edit Text & Images",
        "Dynamic Blog & Lead Capture Forms",
        "Schema.org Structured Data for Google Ranking",
      ],
      href: "https://wa.me/919168727315?text=Hi%20Sachin,%20I%20am%20interested%20in%20the%20Growth%20Tier",
    },
    {
      name: "Full-Stack / E-Commerce",
      rate: "₹45,000+",
      altRate: "$550+",
      hours: "3-4 Weeks",
      subtitle: "Next.js web app or Shopify store",
      features: [
        "Next.js App Router or Shopify Store",
        "Payment Gateway (Razorpay/Stripe)",
        "Database Architecture & API Integration",
        "Dedicated Post-Launch Support & Warranty",
      ],
      href: "https://wa.me/919168727315?text=Hi%20Sachin,%20I%20am%20interested%20in%20the%20Full-Stack%20E-Commerce%20Tier",
    },
  ];

  return (
    <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-[#FDF8F3] text-[#111111]">
      
      {/* 1. Client Feedback (Page 3 top/middle style) */}
      <div className="mb-24">
        <div className="text-center mb-16">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#FFA834] block mb-2 font-display">
            Testimonial
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] font-display">
            <span className="relative inline-block mr-1">
              <span className="absolute bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2 w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-[#FFA834] -z-0" />
              <span className="relative z-10">C</span>
            </span>lient feedback
          </h2>
        </div>

        {/* 3 Feedback Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white rounded-3xl p-8 border border-black/[0.08] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <span className="text-5xl font-serif text-[#111111] leading-none block mb-4">
                  “
                </span>
                <p className="text-sm sm:text-base text-zinc-700 leading-relaxed font-normal mb-8">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div>
                <div className="w-10 h-[2px] bg-black mb-3" />
                <h3 className="text-base font-bold text-zinc-950 font-display">
                  {t.author}
                </h3>
                <span className="text-xs text-zinc-500 font-medium">
                  {t.role}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Partners Bar */}
        <div className="pt-10 border-t border-black/10 flex flex-wrap items-center justify-center gap-8 sm:gap-14 text-sm font-bold text-zinc-400 font-display">
          {techPartners.map((p, pIdx) => (
            <span key={pIdx} className="hover:text-black transition-colors">
              {p.name}
            </span>
          ))}
        </div>
      </div>

      {/* 2. Blog Posts (Page 3 middle style) */}
      <div id="blog" className="pt-16 mb-24 border-t border-black/10">
        <div className="text-center mb-16">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#FFA834] block mb-2 font-display">
            Blog
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] font-display">
            My bl<span className="relative inline-block"><span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-[#FFA834] -z-0" /><span className="relative z-10">o</span></span>g post
          </h2>
        </div>

        {/* 4 Blog Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogPosts.map((post, bIdx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: bIdx * 0.08 }}
            >
              <Link
                href={post.href}
                className="group flex flex-col justify-between h-full bg-white rounded-3xl overflow-hidden border border-black/[0.08] hover:border-[#FFA834] shadow-sm hover:shadow-xl transition-all duration-300 p-4"
              >
                <div>
                  {/* Thumbnail Image */}
                  <div className="relative h-44 w-full rounded-2xl overflow-hidden bg-zinc-100 mb-4">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Metadata: Category & Date */}
                  <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-500 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFA834]" />
                    <span>{post.category}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-[#111111] font-display group-hover:text-[#FFA834] transition-colors leading-snug">
                    {post.title}
                  </h3>
                </div>

                {/* Arrow */}
                <div className="mt-6 flex justify-end">
                  <span className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center text-zinc-400 group-hover:border-black group-hover:bg-[#111111] group-hover:text-white transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 3. Pricing Section (Page 3 bottom & Page 4 top style) */}
      <div id="pricing" className="pt-16 border-t border-black/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#FFA834] block mb-2 font-display">
              Pricing
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] font-display">
              Stay chi<span className="relative inline-block"><span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-[#FFA834] -z-0" /><span className="relative z-10">l</span></span>l and pick your plan
            </h2>
          </div>

          <a
            href="https://wa.me/919168727315?text=Hi%20Sachin,%20I%20want%20to%20discuss%20a%20custom%20website%20project"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#111111] hover:bg-[#FFA834] text-white hover:text-black px-7 py-3.5 text-xs sm:text-sm font-bold tracking-wide transition-all shadow-md active:scale-95 shrink-0"
          >
            <span>Contact For Custom Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, pIdx) => (
            <motion.div
              key={pIdx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: pIdx * 0.1 }}
              className={`rounded-3xl p-8 border transition-all duration-300 flex flex-col justify-between ${
                tier.popular
                  ? "bg-white border-[#FFA834] shadow-xl relative"
                  : "bg-white border-black/[0.08] shadow-sm hover:shadow-xl"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">
                    {tier.name}
                  </span>
                  <span className="text-xs font-bold text-[#FFA834]">
                    {tier.altRate}
                  </span>
                </div>

                <div className="text-3xl sm:text-4xl font-extrabold text-[#111111] font-display mb-1">
                  {tier.rate}
                </div>
                <div className="text-xs text-zinc-500 font-mono mb-6">
                  Delivery: {tier.hours}
                </div>

                <p className="text-xs text-zinc-600 mb-6 font-normal">
                  {tier.subtitle}
                </p>

                <ul className="space-y-2.5 text-xs text-zinc-700 mb-8 border-t border-black/5 pt-6">
                  {tier.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFA834]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={tier.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-between px-6 py-3.5 rounded-full text-xs font-bold tracking-wide transition-all ${
                  tier.popular
                    ? "bg-[#111111] hover:bg-[#FFA834] text-white hover:text-black shadow-md"
                    : "bg-[#FDF8F3] hover:bg-[#111111] text-zinc-900 hover:text-white border border-black/10"
                }`}
              >
                <span>Get Started Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  );
}
