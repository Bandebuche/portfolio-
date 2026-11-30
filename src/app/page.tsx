"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CoreExpertise } from "@/components/CoreExpertise";
import { AboutAndDetails } from "@/components/AboutAndDetails";
import { FeaturedShowcase } from "@/components/FeaturedShowcase";
import { BentoGrid } from "@/components/BentoGrid";
import { ClientFeedbackAndBlog } from "@/components/ClientFeedbackAndBlog";
import { HomeFaqSection } from "@/components/HomeFaqSection";
import { FloatingDock } from "@/components/FloatingDock";
import { Footer } from "@/components/Footer";
import { DEFAULT_PROFILE } from "@/data/profile";
import { DEFAULT_PROJECTS } from "@/data/projects";
import { getStoredProjects } from "@/lib/storage";
import { Project } from "@/types/portfolio";

export default function HomePage() {
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);

  useEffect(() => {
    // Synchronize with local storage updates if admin modified items
    const stored = getStoredProjects();
    if (stored && stored.length > 0) {
      setProjects(stored);
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FDF8F3] text-[#111111] font-sans selection:bg-[#FFA834]/30 selection:text-black overflow-x-hidden">
      
      {/* 1. Header Navigation Bar */}
      <Navbar profile={DEFAULT_PROFILE} />

      {/* Main Content Sections (matching the 4-page PDF editorial design) */}
      <main className="relative z-10 flex flex-col">
        {/* 2. Hero Section: Hello, I'm Sachin Bandebuche + Angled Orange Card with Portrait & Rotating Badge */}
        <HeroSection profile={DEFAULT_PROFILE} />

        {/* 3. Services: My specialties (6 Cards + The Signature Black "SAY HELLO!" Card) */}
        <CoreExpertise />

        {/* 4. About & Details: 4+ Years Experience Teaser + "All over my details find here..." Interactive Resume */}
        <AboutAndDetails />

        {/* 5. Portfolio: My recent work (Top Flagship Ventures with colored mockups & instant new-tab launch) */}
        <FeaturedShowcase projects={projects} />

        {/* 6. Complete 35+ Production Deployments Index with Category Filters & Search */}
        <BentoGrid initialProjects={projects} />

        {/* 7. Client Feedback, Tech Partners, Blog Posts & "Stay chill and pick your plan" Pricing */}
        <ClientFeedbackAndBlog />

        {/* 8. Nagpur Web Development FAQs & Structured Data Schema */}
        <HomeFaqSection />

        {/* 9. Editorial Black Footer: "Let's work together", Contact Cards & Enormous Watermark */}
        <Footer profile={DEFAULT_PROFILE} />

        {/* 10. Minimalist Social Dock */}
        <FloatingDock socials={DEFAULT_PROFILE.socials} />
      </main>

    </div>
  );
}
