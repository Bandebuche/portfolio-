"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function ScrollToTop() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 280) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {showTopBtn && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.75, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.75, y: 20 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          aria-label="Scroll directly to top of page"
          className="fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-50 group flex items-center gap-2 rounded-full border border-indigo-500/40 bg-[#0c0e14]/90 px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs font-mono font-semibold text-white shadow-[0_12px_35px_rgba(0,0,0,0.85),0_0_20px_rgba(99,102,241,0.3)] backdrop-blur-2xl hover:border-indigo-400 hover:bg-indigo-600 hover:shadow-[0_15px_40px_rgba(99,102,241,0.55)] transition-all duration-300 active:scale-95 cursor-pointer"
          title="Go to top / सीधे ऊपर ले जाएँ"
        >
          <div className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-500/20 group-hover:bg-white/20 transition-colors">
            <ArrowUp className="w-3.5 h-3.5 text-indigo-300 group-hover:text-white transition-transform group-hover:-translate-y-0.5" />
          </div>
          <span className="text-[11px] font-mono tracking-wider text-zinc-300 group-hover:text-white uppercase font-bold">
            Top
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
