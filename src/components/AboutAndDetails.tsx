"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Download, Award, Briefcase, GraduationCap, Code2, User } from "lucide-react";

export function AboutAndDetails() {
  const [activeTab, setActiveTab] = useState<"about" | "experience" | "skills" | "education" | "services">("about");

  const tabs = [
    { id: "about", label: "About Me", icon: <User className="w-4 h-4" /> },
    { id: "experience", label: "Experience", icon: <Briefcase className="w-4 h-4" /> },
    { id: "skills", label: "Skills & Tech", icon: <Code2 className="w-4 h-4" /> },
    { id: "education", label: "Education", icon: <GraduationCap className="w-4 h-4" /> },
    { id: "services", label: "Services & NAP", icon: <Award className="w-4 h-4" /> },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-[#FDF8F3] text-[#111111]">
      
      {/* 1. About Me Teaser (Page 1 bottom / Page 2 top style) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
        
        {/* Left Side: Dark Arched Backdrop with Photo & Outlined Badge */}
        <div className="lg:col-span-5 relative flex justify-center">
          <div className="relative w-full max-w-[380px] aspect-[4/5] flex items-end justify-center">
            
            {/* Dark Arch Background */}
            <div 
              aria-hidden="true" 
              className="absolute inset-x-4 top-10 bottom-0 rounded-t-full rounded-b-3xl bg-[#111111] overflow-hidden shadow-xl"
            />

            {/* Portrait Image */}
            <div className="relative z-10 w-full h-[92%] overflow-hidden rounded-b-3xl flex items-end justify-center">
              <Image
                src="/sachin-about.jpg"
                alt="Sachin Bandebuche - Freelance Website Developer Nagpur"
                width={420}
                height={520}
                className="w-full h-full object-cover object-top filter contrast-105"
              />
            </div>

            {/* "4+ Years of experience" Outlined Badge */}
            <div className="absolute top-16 -right-2 sm:-right-6 z-20 bg-white/90 backdrop-blur-md border border-black/10 rounded-2xl p-4 shadow-xl text-center">
              <div className="text-3xl sm:text-4xl font-black text-[#111111] font-display">
                4<span className="text-[#FFA834]">+</span>
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-zinc-700 leading-tight">
                Years of<br />experience
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Headline, Story, Counters & Resume Download */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#FFA834] block mb-2 font-display">
            Hello I&apos;m
          </span>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111111] font-display mb-6 leading-tight">
            <span className="relative inline-block mr-1">
              <span className="absolute bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2 w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#FFA834] -z-0" />
              <span className="relative z-10">S</span>
            </span>achin Bandebuche,
            <br />
            Website Developer
            <br />
            Based in Nagpur
          </h2>

          <p className="text-base text-zinc-600 leading-relaxed font-normal mb-8 max-w-xl">
            That is where I come in. A craftsman of performant code, clean UI architecture, and high-converting web platforms. Based in Nagpur, Maharashtra, I partner directly with ambitious businesses, founders, and retail brands to build digital products that rank on Google and convert visitors into loyal customers.
          </p>

          {/* Metric Stats Row */}
          <div className="grid grid-cols-3 gap-4 sm:gap-8 mb-8 pb-8 border-b border-black/10 w-full max-w-lg">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#111111] font-display">
                35+
              </div>
              <div className="text-xs text-zinc-600 font-medium mt-0.5">
                Shipped live sites
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#111111] font-display">
                4+ Yrs
              </div>
              <div className="text-xs text-zinc-600 font-medium mt-0.5">
                Full-stack coding
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#111111] font-display">
                100%
              </div>
              <div className="text-xs text-zinc-600 font-medium mt-0.5">
                Verified delivery
              </div>
            </div>
          </div>

          {/* Download Resume Button */}
          <a
            href="https://sbresume.lovable.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#111111] hover:bg-[#FFA834] text-white hover:text-black px-7 py-3.5 text-sm font-semibold tracking-wide shadow-md transition-all duration-300 active:scale-95"
          >
            <span>Download My Resume</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

      </div>

      {/* 2. "All over my details find here..." Interactive Specs Grid (Page 2 middle style) */}
      <div id="details" className="pt-16 border-t border-black/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Heading + Vertical Tab Buttons (Col 5) */}
          <div className="lg:col-span-5">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#FFA834] block mb-2 font-display">
              Resume
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111] font-display mb-8">
              <span className="relative inline-block mr-1">
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#FFA834] -z-0" />
                <span className="relative z-10">A</span>
              </span>ll over my details find here...
            </h3>

            {/* Vertical Interactive Tabs */}
            <div className="flex flex-col space-y-3">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center justify-between px-6 py-4 rounded-2xl text-sm font-bold tracking-wide transition-all duration-300 text-left cursor-pointer ${
                      isActive
                        ? "bg-[#111111] text-white shadow-lg"
                        : "bg-white text-zinc-800 border border-black/[0.08] hover:border-[#FFA834] hover:bg-[#FAF2E8]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {tab.icon}
                      <span>{tab.label}</span>
                    </span>
                    <ArrowUpRight className={`w-4 h-4 ${isActive ? "text-[#FFA834]" : "text-zinc-400"}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Dynamic Detail Pane (Col 7) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-black/[0.08] shadow-sm">
            
            {/* Tab 1: About Me (Details Key-Value Table from PDF) */}
            {activeTab === "about" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="text-2xl font-bold text-[#111111] font-display mb-3">
                  Based in Nagpur, Maharashtra
                </h4>
                <p className="text-sm text-zinc-600 leading-relaxed mb-8 font-normal">
                  Sachin Bandebuche is a professional full-stack website developer based in Nagpur, India. Dedicated to crafting pixel-perfect, accessible, and ultra-fast web experiences with modern architecture.
                </p>

                {/* 2-Column Specs Grid (exact PDF structure) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-sm border-t border-black/10 pt-6">
                  <div>
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1">Name</span>
                    <span className="font-bold text-zinc-900">Sachin Bandebuche</span>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1">Nationality</span>
                    <span className="font-bold text-zinc-900">Indian</span>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1">Phone / WhatsApp</span>
                    <a href="tel:+919168727315" className="font-bold text-zinc-900 hover:text-[#FFA834] underline">
                      +91 9168727315
                    </a>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1">Email</span>
                    <a href="mailto:sachinbandebuche@gmail.com" className="font-bold text-zinc-900 hover:text-[#FFA834] underline break-all">
                      sachinbandebuche@gmail.com
                    </a>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1">Experience</span>
                    <span className="font-bold text-zinc-900">4+ Years</span>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1">Freelance</span>
                    <span className="inline-flex items-center gap-1.5 font-bold text-emerald-600">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Available for Projects
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1">Location</span>
                    <span className="font-bold text-zinc-900">Nagpur, Maharashtra (440001)</span>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1">Languages</span>
                    <span className="font-bold text-zinc-900">English, Hindi, Marathi</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tab 2: Experience */}
            {activeTab === "experience" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <h4 className="text-2xl font-bold text-[#111111] font-display mb-3">
                  Professional Experience
                </h4>
                <div className="space-y-4">
                  <div className="border-l-2 border-[#FFA834] pl-4">
                    <span className="text-xs font-mono text-[#FFA834] font-bold">2022 — PRESENT</span>
                    <h5 className="text-base font-bold text-zinc-900">Lead Freelance Website Developer</h5>
                    <p className="text-xs text-zinc-600 mt-1">
                      Shipped 35+ commercial projects across Nagpur, Mumbai, Pune, and international clients including Fruffles, Just Farm, Support Desk, and Digital Azadi.
                    </p>
                  </div>
                  <div className="border-l-2 border-zinc-300 pl-4">
                    <span className="text-xs font-mono text-zinc-500 font-bold">2020 — 2022</span>
                    <h5 className="text-base font-bold text-zinc-900">Frontend & WordPress Engineer</h5>
                    <p className="text-xs text-zinc-600 mt-1">
                      Engineered high-converting e-commerce funnels, customized Shopify themes, and managed cloud deployments with sub-second response times.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tab 3: Skills */}
            {activeTab === "skills" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="text-2xl font-bold text-[#111111] font-display mb-4">
                  Technical Stack & Disciplines
                </h4>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["Next.js 14", "React 18", "TypeScript", "Tailwind CSS", "WordPress", "Shopify Liquid", "Node.js", "WooCommerce", "REST APIs", "Google Cloud", "Vercel Edge", "SEO & GEO"].map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-full bg-[#FDF8F3] border border-black/10 text-xs font-bold text-zinc-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  Every site is engineered with zero bloat, mobile-first responsiveness, and Google Lighthouse 95+ Core Web Vitals compliance.
                </p>
              </motion.div>
            )}

            {/* Tab 4: Education */}
            {activeTab === "education" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="text-2xl font-bold text-[#111111] font-display mb-3">
                  Education & Certifications
                </h4>
                <div className="border-l-2 border-[#FFA834] pl-4 space-y-1 mb-4">
                  <span className="text-xs font-mono text-[#FFA834] font-bold">COMPUTER SCIENCE & WEB ENGINEERING</span>
                  <h5 className="text-base font-bold text-zinc-900">Full-Stack Modern Web Engineering</h5>
                  <p className="text-xs text-zinc-600">
                    Comprehensive foundation in algorithms, asynchronous UI rendering, relational database modeling, and cloud architecture.
                  </p>
                </div>
              </motion.div>
            )}

            {/* Tab 5: Services & NAP */}
            {activeTab === "services" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="text-2xl font-bold text-[#111111] font-display mb-3">
                  Nagpur NAP & Office Details
                </h4>
                <div className="space-y-3 text-sm">
                  <p className="text-zinc-600">
                    <strong className="text-zinc-900">Name:</strong> Sachin Bandebuche
                  </p>
                  <p className="text-zinc-600">
                    <strong className="text-zinc-900">City & Postal:</strong> Nagpur, Maharashtra, India (440001)
                  </p>
                  <p className="text-zinc-600">
                    <strong className="text-zinc-900">Direct Phone:</strong> +91 9168727315
                  </p>
                  <p className="text-zinc-600">
                    <strong className="text-zinc-900">Email:</strong> sachinbandebuche@gmail.com
                  </p>
                </div>
              </motion.div>
            )}

          </div>

        </div>
      </div>

    </section>
  );
}
