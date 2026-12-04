"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, User, Briefcase, GraduationCap, Code2, Award } from "lucide-react";
import { WORK_EXPERIENCE } from "@/data/experience";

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
      {/* Band 1: White About Me Teaser */}
      <section id="about" className="w-full bg-white text-[#111111] pb-20 lg:pb-28 pt-6 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            
            {/* Left Side: Dark Organic Arch + Unobstructed Studio Cutout + Clean Bottom Badge */}
            <div className="lg:col-span-5 relative flex flex-col items-center">
              <div className="relative w-full max-w-[300px] sm:max-w-[370px] aspect-square flex items-end justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-3 sm:inset-x-4 top-6 bottom-0 rounded-t-[9rem] rounded-b-[2.5rem] bg-[#111111] shadow-xl -rotate-3"
                />

                <div className="absolute inset-x-3 sm:inset-x-4 top-0 bottom-0 z-10 overflow-hidden rounded-b-[2.5rem] -rotate-3 flex items-end justify-center pointer-events-none">
                  <div className="rotate-3 w-[104%] h-[92%] translate-y-1 flex items-end justify-center">
                    <Image
                      src="/sachin-hero-cutout.png"
                      alt="Sachin Bandebuche — Shopify AI & AI Agentic Developer Nagpur"
                      width={520}
                      height={520}
                      className="w-full h-full object-contain object-bottom"
                    />
                  </div>
                </div>
              </div>

              {/* Clean bottom badge never overlapping face */}
              <div className="relative z-20 -mt-7 sm:-mt-8 self-center sm:self-end sm:mr-2 inline-flex items-center gap-3.5 rounded-2xl bg-white border border-black/10 px-4 py-2.5 sm:px-5 sm:py-3 shadow-xl">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#FFA834] flex items-center justify-center shrink-0 shadow-sm">
                  <span className="text-xl sm:text-2xl font-extrabold text-[#111111] font-display">
                    4+
                  </span>
                </div>
                <span className="text-base sm:text-xl font-extrabold font-display text-outline-dark leading-tight block">
                  Years of
                  <br />
                  experience
                </span>
              </div>
            </div>

            {/* Right Side */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <span className="text-sm sm:text-base font-bold text-[#FFA834] block mb-2 font-display">
                Hello I&apos;m
              </span>

              <h2 className="text-3xl sm:text-4xl xl:text-5xl font-bold tracking-tight text-[#111111] font-display mb-5 leading-[1.12] break-words w-full">
                <span className="relative inline-block">
                  <span className="absolute bottom-0.5 sm:bottom-1 -left-1.5 w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#FFA834] z-0" />
                  <span className="relative z-10">S</span>
                </span>achin Bandebuche,
                <br />
                WordPress, Shopify &amp; AI Agentic Developer
                <span className="text-xl sm:text-3xl font-bold block mt-2">
                  Based in Nagpur
                </span>
              </h2>

              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-sans font-normal mb-8 max-w-xl">
                I am a WordPress Developer, Shopify AI Developer &amp; AI Agentic Developer with 4+ years of production experience, presently working on custom WordPress business portals, high-converting Shopify e-commerce stores, and intelligent AI agentic workflows for clients worldwide.
              </p>

              <div className="grid grid-cols-3 gap-4 sm:gap-10 mb-8 w-full max-w-md font-sans">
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

              <a
                href="https://sbresume.lovable.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#111111] hover:bg-[#FFA834] text-white hover:text-[#111111] px-6 sm:px-7 py-3.5 text-sm font-semibold transition-all duration-300 shadow-sm active:scale-95 font-sans"
              >
                <span>Download My Resume</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Band 2: Cool Light Grey Resume Details Section (#F5F5F5) */}
      <section id="details" className="w-full bg-[#F5F5F5] text-[#111111] py-20 lg:py-28 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            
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
                      className={`flex items-center justify-between px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl text-sm font-bold transition-all duration-200 text-left cursor-pointer ${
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

            {/* Right Column: Dynamic Detail Content (Col 7) */}
            <div className="lg:col-span-7 pt-2 sm:pt-4 font-sans">
              
              {/* Tab 1: About Me */}
              {activeTab === "about" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display mb-4">
                    WordPress, Shopify AI &amp; AI Agentic Developer
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-8 font-normal">
                    Sachin Bandebuche is a WordPress Developer, Shopify AI Developer &amp; AI Agentic Developer with 4 years of hands-on experience in Nagpur, India — presently working on custom WordPress business portals, high-converting Shopify stores, and autonomous AI agentic applications.
                  </p>

                  <div className="space-y-3 sm:space-y-4 text-sm sm:text-base border-t border-black/10 pt-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-1">
                      <span className="text-zinc-500 font-medium text-xs sm:text-sm">Name</span>
                      <span className="sm:col-span-2 font-bold text-[#111111]">Sachin Bandebuche</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-1">
                      <span className="text-zinc-500 font-medium text-xs sm:text-sm">Role</span>
                      <span className="sm:col-span-2 font-bold text-[#111111]">WordPress Developer, Shopify AI &amp; AI Agentic Developer</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-1">
                      <span className="text-zinc-500 font-medium text-xs sm:text-sm">Status</span>
                      <span className="sm:col-span-2 inline-flex items-center gap-2 font-bold text-emerald-600">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span>Presently working, open for projects</span>
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-1">
                      <span className="text-zinc-500 font-medium text-xs sm:text-sm">Experience</span>
                      <span className="sm:col-span-2 font-bold text-[#111111]">4+ years</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-1">
                      <span className="text-zinc-500 font-medium text-xs sm:text-sm">City</span>
                      <span className="sm:col-span-2 font-bold text-[#111111]">Nagpur, Maharashtra, India</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-1">
                      <span className="text-zinc-500 font-medium text-xs sm:text-sm">Phone</span>
                      <a href="tel:+919168727315" className="sm:col-span-2 font-bold text-[#111111] hover:text-[#FFA834]">
                        +91 9168727315
                      </a>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-1">
                      <span className="text-zinc-500 font-medium text-xs sm:text-sm">Email</span>
                      <a href="mailto:sachinbandebuche@gmail.com" className="sm:col-span-2 font-bold text-[#111111] hover:text-[#FFA834] break-all">
                        sachinbandebuche@gmail.com
                      </a>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-1">
                      <span className="text-zinc-500 font-medium text-xs sm:text-sm">Languages</span>
                      <span className="sm:col-span-2 font-bold text-[#111111]">English, Hindi, Marathi</span>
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
                  className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm space-y-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/10 pb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-[#111111] font-display">
                        Work Experience
                      </h3>
                      <p className="text-xs font-bold text-[#FFA834] mt-1 font-sans">
                        4 Years Experience • Presently Working
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 text-xs font-bold text-emerald-700 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Presently working</span>
                    </span>
                  </div>

                  <div className="space-y-6">
                    {WORK_EXPERIENCE.map((item) => (
                      <div
                        key={item.id}
                        className={`border-l-2 pl-4 sm:pl-5 ${
                          item.current ? "border-[#FFA834]" : "border-black/15"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <span
                            className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                              item.current ? "text-emerald-700" : "text-[#D97706]"
                            }`}
                          >
                            {item.current && (
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            )}
                            <span>{item.period}</span>
                          </span>
                        </div>

                        <h4 className="text-base sm:text-lg font-bold text-[#111111] font-display leading-snug">
                          {item.role}
                        </h4>
                        <p className="text-xs sm:text-sm font-semibold text-zinc-700 mt-0.5">
                          {item.company}
                        </p>

                        <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-zinc-600 leading-relaxed">
                          {item.highlights.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#FFA834] shrink-0"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Tab 3: Education (Exact Polytechnic & RTMNU details requested) */}
              {activeTab === "education" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm space-y-6"
                >
                  <h3 className="text-2xl font-bold text-[#111111] font-display">
                    Education
                  </h3>

                  <div className="space-y-6">
                    <div className="border-l-2 border-[#FFA834] pl-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 mb-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span>Pursuing</span>
                      </span>
                      <h4 className="text-lg font-bold text-[#111111] font-display">
                        B.Tech (Pursuing)
                      </h4>
                      <p className="text-sm font-medium text-zinc-700 mt-0.5">
                        From RTMNU University, Nagpur
                      </p>
                      <p className="text-xs sm:text-sm text-zinc-500 mt-1">
                        Rashtrasant Tukadoji Maharaj Nagpur University — advancing engineering foundations in software systems, AI technologies, and scalable web architectures.
                      </p>
                    </div>

                    <div className="border-l-2 border-[#111111] pl-4">
                      <span className="text-xs font-bold text-[#FFA834]">
                        Completed Diploma
                      </span>
                      <h4 className="text-lg font-bold text-[#111111] font-display mt-0.5">
                        Diploma in Computer Science &amp; Computer Technology
                      </h4>
                      <p className="text-sm font-medium text-zinc-700 mt-0.5">
                        Government Polytechnic Sakoli
                      </p>
                      <p className="text-xs sm:text-sm text-zinc-500 mt-1">
                        Built core programming, web engineering, database management, and computer science fundamentals.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Tab 4: Skills (WordPress, Shopify, AI + core tools) */}
              {activeTab === "skills" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm"
                >
                  <h3 className="text-2xl font-bold text-[#111111] font-display mb-4">
                    Skills &amp; Core Capabilities
                  </h3>
                  <div className="flex flex-wrap gap-2.5 mb-5">
                    {[
                      "WordPress",
                      "Shopify",
                      "AI",
                      "AI Agentic Developer",
                      "Shopify Liquid",
                      "WooCommerce",
                      "AI Web Workflows",
                      "React",
                      "TypeScript",
                      "Tailwind CSS",
                      "Node.js",
                      "REST APIs",
                      "Google Apps Script",
                      "Technical SEO & GEO"
                    ].map((skill, idx) => (
                      <span
                        key={idx}
                        className={`px-4 py-2 rounded-lg text-xs font-bold ${
                          idx < 4
                            ? "bg-[#111111] text-white"
                            : "bg-[#F5F5F5] text-[#111111]"
                        }`}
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

              {/* Tab 5: Services & NAP */}
              {activeTab === "services" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm space-y-3 text-sm"
                >
                  <h3 className="text-2xl font-bold text-[#111111] font-display mb-3">
                    Nagpur Office &amp; NAP Credentials
                  </h3>
                  <p className="text-zinc-600">
                    <strong className="text-[#111111]">Developer:</strong> Sachin Bandebuche — Shopify &amp; AI • AI Agentic Developer
                  </p>
                  <p className="text-zinc-600">
                    <strong className="text-[#111111]">Status:</strong> Presently working, open for projects
                  </p>
                  <p className="text-zinc-600">
                    <strong className="text-[#111111]">Service Area:</strong> Nagpur, Maharashtra, India (440001) &amp; Global Remote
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
