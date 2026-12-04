"use client";

import React, { useState, useMemo } from "react";
import { BentoCard } from "./BentoCard";
import { CategoryFilter } from "./CategoryFilter";
import { Project } from "@/types/portfolio";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUp } from "lucide-react";

interface BentoGridProps {
  initialProjects: Project[];
}

const SECTION_META: Record<string, { title: string; subtitle: string; badge: string }> = {
  WordPress: {
    title: "WordPress Websites",
    subtitle: "Digital Azadi LMS, corporate WordPress websites, WooCommerce & SEO portals.",
    badge: "WordPress • Priority",
  },
  Chakravyuh: {
    title: "Chakravyuh Platform",
    subtitle: "AI-powered enterprise business automation & CRM workflows.",
    badge: "Chakravyuh",
  },
  Shopify: {
    title: "Shopify & E-Commerce Stores",
    subtitle: "High-converting Shopify storefronts, subscription D2C brands & ordering systems.",
    badge: "Shopify & D2C",
  },
  "SaaS Dashboards": {
    title: "SaaS Dashboards & Support Desks",
    subtitle: "Custom SaaS dashboards, live SLA analytics decks, Kanban triage & ticket trackers.",
    badge: "SaaS Dashboards",
  },
  "AI Web Apps": {
    title: "AI Web Apps & Digital Platforms",
    subtitle: "Autonomous AI Agentic web apps, webinar conversion funnels & executive portals.",
    badge: "AI Web Apps",
  },
};

const CATEGORY_ORDER = ["WordPress", "Chakravyuh", "Shopify", "SaaS Dashboards", "AI Web Apps"];

export function BentoGrid({ initialProjects }: BentoGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const categories = useMemo(() => {
    const preferredOrder = ["All", ...CATEGORY_ORDER];
    const found = new Set<string>();
    initialProjects.forEach((p) => {
      if (p.category) found.add(p.category);
    });
    const result: string[] = [];
    preferredOrder.forEach((cat) => {
      if (cat === "All" || found.has(cat)) {
        result.push(cat);
        found.delete(cat);
      }
    });
    found.forEach((cat) => result.push(cat));
    return result;
  }, [initialProjects]);

  const filteredProjects = useMemo(() => {
    return initialProjects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.tags.some((t) => t.toLowerCase().includes(q)) ||
        project.category.toLowerCase().includes(q) ||
        project.url.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [initialProjects, selectedCategory, searchQuery]);

  const isSearching = searchQuery.trim().length > 0;

  // Grouped sections in strict priority order: WordPress -> Chakravyuh -> Shopify -> SaaS Dashboards -> AI Web Apps
  const groupedSections = useMemo(() => {
    const groups: { category: string; items: Project[] }[] = [];
    const seen = new Set<string>();

    const order = [...CATEGORY_ORDER];
    filteredProjects.forEach((p) => {
      if (p.category && !order.includes(p.category)) order.push(p.category);
    });

    for (const cat of order) {
      if (seen.has(cat)) continue;
      seen.add(cat);
      const items = filteredProjects.filter((p) => p.category === cat);
      if (items.length > 0) {
        groups.push({ category: cat, items });
      }
    }
    return groups;
  }, [filteredProjects]);

  // Initially when viewing "All" without search/expansion: show WordPress + Chakravyuh + Shopify (~9 top priority sites),
  // and reveal SaaS Dashboards + AI Web Apps cleanly when user clicks "More" or picks a category pill!
  const visibleSections = useMemo(() => {
    if (selectedCategory !== "All" || isSearching || showAll) {
      return groupedSections;
    }
    return groupedSections.filter((g) =>
      ["WordPress", "Chakravyuh", "Shopify"].includes(g.category)
    );
  }, [groupedSections, selectedCategory, isSearching, showAll]);

  const hiddenCount = useMemo(() => {
    if (selectedCategory !== "All" || isSearching || showAll) return 0;
    return groupedSections
      .filter((g) => !["WordPress", "Chakravyuh", "Shopify"].includes(g.category))
      .reduce((acc, g) => acc + g.items.length, 0);
  }, [groupedSections, selectedCategory, isSearching, showAll]);

  const visibleTotalCount = visibleSections.reduce((acc, g) => acc + g.items.length, 0);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === "All") {
      setShowAll(false);
    }
  };

  return (
    <section id="all-projects" className="w-full bg-[#F5F5F5] text-[#111111] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-10 text-left border-b border-black/10 pb-6">
          <span className="text-sm sm:text-base font-bold text-[#FFA834] block mb-2 font-display">
            Production Index
          </span>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] font-display">
                All Production Systems ({initialProjects.length})
              </h2>
              <p className="text-sm text-zinc-600 mt-1 font-sans">
                Organized by priority: WordPress Websites first, then Chakravyuh, Shopify, SaaS Dashboards, and AI Web Apps.
              </p>
            </div>
            <div className="text-xs text-zinc-500 font-bold font-sans">
              Showing {visibleTotalCount} of {filteredProjects.length}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs & Search */}
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategoryChange}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          totalCount={initialProjects.length}
        />

        {/* Grouped Category Sections */}
        <div className="space-y-14">
          {visibleSections.map((group) => {
            const meta = SECTION_META[group.category] || {
              title: group.category,
              subtitle: `Live deployments in ${group.category}`,
              badge: group.category,
            };

            return (
              <div key={group.category} className="space-y-6">
                {/* Category Section Sub-Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-l-4 border-[#FFA834] pl-4 py-1">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-xl sm:text-2xl font-bold text-[#111111] font-display">
                        {meta.title}
                      </h3>
                      <span className="rounded-full bg-[#111111] text-white px-2.5 py-0.5 text-xs font-bold font-sans">
                        {group.items.length}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-600 font-sans mt-0.5">
                      {meta.subtitle}
                    </p>
                  </div>
                </div>

                {/* Cards Grid for this Section */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  <AnimatePresence mode="popLayout">
                    {group.items.map((project, index) => (
                      <BentoCard key={project.id} project={project} index={index} />
                    ))}
                  </AnimatePresence>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Show More / Show Less Toggle Button for SaaS Dashboards & AI Web Apps */}
        {selectedCategory === "All" && !isSearching && (hiddenCount > 0 || showAll) && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#111111] hover:bg-[#FFA834] text-white hover:text-[#111111] px-8 py-4 text-sm font-bold tracking-wide shadow-md transition-all duration-300 cursor-pointer active:scale-95 font-sans"
            >
              {showAll ? (
                <>
                  <span>Show Less</span>
                  <ArrowUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>More — SaaS Dashboards &amp; AI Web Apps ({hiddenCount} Websites)</span>
                  <ArrowDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="py-20 text-center rounded-2xl border border-dashed border-black/15 bg-white">
            <p className="text-sm font-medium text-zinc-500 mb-2 font-sans">
              No production deployments matching &quot;{searchQuery}&quot;
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
                setShowAll(false);
              }}
              className="text-xs font-bold text-[#FFA834] hover:underline font-sans"
            >
              Clear all filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
