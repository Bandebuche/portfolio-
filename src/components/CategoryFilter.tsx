"use client";

import React from "react";
import { SearchIcon } from "./Icons";

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalCount: number;
}

export function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  totalCount,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8 pb-4">
      {/* Category Segmented Tabs */}
      <div className="flex flex-wrap items-center gap-2 overflow-x-auto no-scrollbar py-1">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold font-sans tracking-wide transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#111111] text-white shadow-md"
                  : "bg-white text-zinc-700 border border-black/10 hover:border-[#FFA834] hover:bg-[#FAF4EE]"
              }`}
            >
              <span>{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Modern Search Bar */}
      <div className="relative min-w-[240px] sm:w-72">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-400">
          <SearchIcon className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={`Search ${totalCount} deployments...`}
          className="w-full rounded-full border border-black/10 bg-white py-2.5 pl-10 pr-12 text-xs font-medium text-zinc-900 placeholder-zinc-400 focus:border-[#FFA834] focus:outline-none focus:ring-2 focus:ring-[#FFA834]/30 transition-all shadow-sm"
        />
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
          <kbd className="hidden sm:inline-block rounded-md border border-black/10 bg-[#FDF8F3] px-1.5 py-0.5 text-[10px] font-mono text-zinc-500">
            ⌘K
          </kbd>
        </div>
      </div>
    </div>
  );
}
