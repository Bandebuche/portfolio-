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

export function BentoGrid({ initialProjects }: BentoGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const INITIAL_VISIBLE = 6;

  const categories = useMemo(() => {
    const preferredOrder = ["All", "AI Web Apps", "Dashboards", "E-Commerce / SaaS", "WordPress"];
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
        project.category.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [initialProjects, selectedCategory, searchQuery]);

  // If user searches or clicked "More", show all matching; otherwise show first 6 cleanly
  const isSearching = searchQuery.trim().length > 0;
  const displayedProjects =
    showAll || isSearching ? filteredProjects : filteredProjects.slice(0, INITIAL_VISIBLE);
  const remainingCount = Math.max(0, filteredProjects.length - INITIAL_VISIBLE);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setShowAll(false);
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
                Browse through deployed AI apps, real-time analytics hubs, and high-conversion client platforms.
              </p>
            </div>
            <div className="text-xs text-zinc-500 font-bold font-sans">
              Showing {displayedProjects.length} of {filteredProjects.length}
            </div>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategoryChange}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          totalCount={initialProjects.length}
        />

        {/* Grid of Projects (6 visible initially, expandable with More) */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, index) => (
              <BentoCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Show More / Show Less Toggle Button when > 6 matching items */}
        {!isSearching && remainingCount > 0 && (
          <div className="mt-10 flex justify-center">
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
                  <span>More ({remainingCount} More Websites)</span>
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
