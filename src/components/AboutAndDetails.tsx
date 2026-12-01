"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, User, Briefcase, GraduationCap, Code2, Award } from "lucide-react";

export function AboutAndDetails() {
  const [activeTab, setActiveTab] = useState<"about" | "experience" | "education" | "skills" | "services">("about");

  const tabs = [
    { id: "about", label: "About Me", icon: <User className="w-4 h-4" /> },
    { id: "experience", label: "Experience", icon: <Briefcase className="w-4 h-4" /> },
    { id: "education", label: "Education", icon: <GraduationCap className="w-4 h-4" /> },
    { id: "skills", label: "Skills", icon: <Code2 className="w-4 h-4" /> },
    { id: "services", label: "Nagpur NAP", icon: <Award className="w-4 h-4" /> },
  ];

  return (
    <>
      {/* Band 1: White About Me Teaser (matching PDF Page 1 bottom / Page 2 top) */}
      <section id="about" className="w-full bg-white text-[#111111] pb-20 lg:pb-28 pt-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Side: Dark Organic Arch with Transparent Studio Cutout + Outlined Experience Text */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-[390px] aspect-square flex items-end justify-center">
                
                {/* Bold Matte Black Organic Blob Shape */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-4 top-8 bottom-0 rounded-t-[10rem] rounded-b-[2.5rem] bg-[#111111] shadow-xl -rotate-3"
                />

                {/* Transparent Studio Cutout Sitting Flush & Upright Inside Dark Shape */}
                <div className="absolute inset-x-4 top-0 bottom-0 z-10 overflow-hidden rounded-b-[2.5rem] -rotate-3 flex items-end justify-center pointer-events-none">
                  <div className="rotate-3 w-[104%] h-[90%] translate-y-1 flex items-end justify-center">
                    <Image
                      src="/sachin-hero-cutout.png"
                      alt="Sachin Bandebuche — Website Developer Nagpur"
                      width={520}
                      height={520}
                      className="w-full h-full object-contain object-bottom"
                    />
                  </div>
                </div>

                {/* "4+ Years of experience" Floating Circle & Outlined Font Accent (PDF Page 2 top) */}
                <div className="absolute bottom-8 -right-2 sm:-right-8 z-20 flex flex-col items-start pointer-events-none select-none">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#FFA834] flex items-center justify-center shadow-lg">
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#111111] font-display">
                      4+
                    </span>
                  </div>
                  <div className="mt-1 bg-white/85 backdrop-blur-sm px-2.5 py-1 rounded-lg">
                    <span className="text-xl sm:text-2xl font-extrabold font-display text-outline-dark leading-tight block">
                      Years of
                      <br />
                      experience
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Side: Syne Display Title + Story + Stats + Download My Resume */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <span className="text-sm sm:text-base font-bold text-[#FFA834] block mb-2 font-display">
                Hello I&apos;m
              </span>

              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] font-display mb-6 leading-[1.12]">
                <span className="relative inline-block">
                  <span className="absolute bottom-0.5 sm:bottom-1 -left-1.5 w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#FFA834] z-0" />
                  <span className="relative z-10">S</span>
                </span>achin Bandebuche,
                <br />
                Website Developer
                <br />
                <span className="text-2xl sm:text-3xl font-bold block mt-2">
                  Based in Nagpur
                </span>
              </h2>

              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-sans font-normal mb-8 max-w-xl">
                That is where I come in. A builder of clean interfaces, high-speed backends, and high-converting digital storefronts. Based in Nagpur, Maharashtra, I partner directly with local founders, clinics, restaurants, and SaaS teams to engineer sites that rank on Google and turn visitors into customers.
              </p>

              {/* Metric Stats Row matching PDF Page 2 top */}
              <div className="grid grid-cols-3 gap-6 sm:gap-10 mb-8 w-full max-w-md font-sans">
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-[#111111] font-display">
                    35+
                  </div>
                  <div className="text-xs text-zinc-500 font-medium mt-0.5">
                    Shipped live sites
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-[#111111] font-display">
                    100%
                  </div>
                  <div className="text-xs text-zinc-500 font-medium mt-0.5">
                    Client satisfaction
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-[#111111] font-display">
                    &lt;1s
                  </div>
                  <div className="text-xs text-zinc-500 font-medium mt-0.5">
                    Avg. page speed
                  </div>
                </div>
              </div>

              {/* Download Resume Pill Button */}
              <a
                href="https://sbresume.lovable.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#111111] hover:bg-[#FFA834] text-white hover:text-[#111111] px-7 py-3.5 text-sm font-semibold transition-all duration-300 shadow-sm active:scale-95 font-sans"
              >
                <span>Download My Resume</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Band 2: Cool Light Grey Resume Details Section (#F5F5F5, matching PDF Page 2 middle) */}
      <section id="details" className="w-full bg-[#F5F5F5] text-[#111111] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Heading + Vertical Tab Buttons (Col 5) */}
            <div className="lg:col-span-5">
              <span className="text-sm sm:text-base font-bold text-[#FFA834] block mb-2 font-display">
                Resume
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] font-display mb-8 leading-tight">
                <span className="relative inline-block">
                  <span className="absolute bottom-0.5 -left-1 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-[#FFA834] z-0" />
                  <span className="relative z-10">A</span>
                </span>ll over my
                <br />
                details find
                <br />
                here...
              </h2>

              <div className="flex flex-col space-y-3 font-sans">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex items-center justify-between px-6 py-4 rounded-xl text-sm font-bold transition-all duration-200 text-left cursor-pointer ${
                        isActive
                          ? "bg-[#111111] text-white shadow-md"
                          : "bg-white text-[#111111] hover:bg-[#FFA834]/15"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        {tab.icon}
                        <span>{tab.label}</span>
                      </span>
                      <ArrowUpRight className={`w-4 h-4 ${isActive ? "text-white" : "text-zinc-500"}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Clean Specs / Details Content (Col 7) */}
            <div className="lg:col-span-7 pt-2 sm:pt-4 font-sans">
              
              {activeTab === "about" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display mb-4">
                    Based in Nagpur, Maharashtra
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-8 font-normal">
                    Sachin Bandebuche is a freelance full-stack website developer based in Nagpur, India. Over the past 4+ years, he has built commercial Next.js platforms, lightweight WordPress business sites, and Shopify e-commerce stores trusted by local and international clients.
                  </p>

                  <div className="space-y-4 text-sm sm:text-base border-t border-black/10 pt-6">
                    <div className="grid grid-cols-3 gap-4 py-1">
                      <span className="text-zinc-500 font-medium">Name</span>
                      <span className="col-span-2 font-bold text-[#111111]">Sachin Bandebuche</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 py-1">
                      <span className="text-zinc-500 font-medium">City</span>
                      <span className="col-span-2 font-bold text-[#111111]">Nagpur, Maharashtra, India</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 py-1">
                      <span className="text-zinc-500 font-medium">Phone</span>
                      <a href="tel:+919168727315" className="col-span-2 font-bold text-[#111111] hover:text-[#FFA834]">
                        +91 9168727315
                      </a>
                    </div>
                    <div className="grid grid-cols-3 gap-4 py-1">
                      <span className="text-zinc-500 font-medium">Email</span>
                      <a href="mailto:sachinbandebuche@gmail.com" className="col-span-2 font-bold text-[#111111] hover:text-[#FFA834] break-all">
                        sachinbandebuche@gmail.com
                      </a>
                    </div>
                    <div className="grid grid-cols-3 gap-4 py-1">
                      <span className="text-zinc-500 font-medium">Experience</span>
                      <span className="col-span-2 font-bold text-[#111111]">4+ years</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 py-1">
                      <span className="text-zinc-500 font-medium">Freelance</span>
                      <span className="col-span-2 font-bold text-emerald-600">Available</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 py-1">
                      <span className="text-zinc-500 font-medium">GitHub</span>
                      <a href="https://github.com/Bandebuche" target="_blank" rel="noopener noreferrer" className="col-span-2 font-bold text-[#111111] hover:text-[#FFA834]">
                        github.com/Bandebuche
                      </a>
                    </div>
                    <div className="grid grid-cols-3 gap-4 py-1">
                      <span className="text-zinc-500 font-medium">Languages</span>
                      <span className="col-span-2 font-bold text-[#111111]">English, Hindi, Marathi</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "experience" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-8 shadow-sm space-y-6"
                >
                  <h3 className="text-2xl font-bold text-[#111111] font-display">
                    Professional Experience
                  </h3>
                  <div className="space-y-5">
                    <div className="border-l-2 border-[#FFA834] pl-4">
                      <span className="text-xs font-bold text-[#FFA834]">2022 — Present</span>
                      <h4 className="text-lg font-bold text-[#111111] font-display mt-0.5">
                        Lead Freelance Website Developer
                      </h4>
                      <p className="text-sm text-zinc-600 mt-1">
                        Shipped 35+ commercial websites and dashboards across Nagpur, Maharashtra, and remote global clients including Fruffles Desserts, Just Farm Dairy, Support Desk, and Digital Azadi.
                      </p>
                    </div>
                    <div className="border-l-2 border-zinc-300 pl-4">
                      <span className="text-xs font-bold text-zinc-500">2020 — 2022</span>
                      <h4 className="text-lg font-bold text-[#111111] font-display mt-0.5">
                        Frontend &amp; WordPress Engineer
                      </h4>
                      <p className="text-sm text-zinc-600 mt-1">
                        Built high-converting landing funnels, custom WooCommerce stores, and SEO-optimized local business websites.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "education" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-8 shadow-sm"
                >
                  <h3 className="text-2xl font-bold text-[#111111] font-display mb-4">
                    Education &amp; Engineering Background
                  </h3>
                  <div className="border-l-2 border-[#FFA834] pl-4 space-y-1">
                    <span className="text-xs font-bold text-[#FFA834]">Computer Science &amp; Web Systems</span>
                    <h4 className="text-lg font-bold text-[#111111] font-display">
                      Full-Stack Modern Web Engineering
                    </h4>
                    <p className="text-sm text-zinc-600 mt-1">
                      Focused training in web performance optimization, React &amp; Next.js server rendering, REST API architecture, and technical SEO.
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === "skills" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-8 shadow-sm"
                >
                  <h3 className="text-2xl font-bold text-[#111111] font-display mb-4">
                    Technical Stack &amp; Capabilities
                  </h3>
                  <div className="flex flex-wrap gap-2.5 mb-5">
                    {["Next.js 14", "React 18", "TypeScript", "Tailwind CSS", "WordPress", "Shopify Liquid", "WooCommerce", "Node.js", "REST APIs", "Google Apps Script", "Vercel Edge", "Technical SEO & GEO"].map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 rounded-lg bg-[#F5F5F5] text-xs font-bold text-[#111111]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-zinc-600">
                    Every project is built mobile-first, lightweight, and verified to pass Google Core Web Vitals (LCP &lt; 2.5s, CLS &lt; 0.1).
                  </p>
                </motion.div>
              )}

              {activeTab === "services" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-8 shadow-sm space-y-3 text-sm"
                >
                  <h3 className="text-2xl font-bold text-[#111111] font-display mb-3">
                    Nagpur Office &amp; NAP Credentials
                  </h3>
                  <p className="text-zinc-600">
                    <strong className="text-[#111111]">Business / Name:</strong> Sachin Bandebuche
                  </p>
                  <p className="text-zinc-600">
                    <strong className="text-[#111111]">Service Area:</strong> Nagpur, Maharashtra, India (440001) &amp; Remote
                  </p>
                  <p className="text-zinc-600">
                    <strong className="text-[#111111]">Phone / WhatsApp:</strong> +91 9168727315
                  </p>
                  <p className="text-zinc-600">
                    <strong className="text-[#111111]">Email:</strong> sachinbandebuche@gmail.com
                  </p>
                </motion.div>
              )}

            </div>

          </div>
        </div>
      </section>
    </>
  );
}
