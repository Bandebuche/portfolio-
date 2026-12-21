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
          className="fixed bottom-[calc(9.25rem+env(safe-area-inset-bottom,0px))] right-4 sm:bottom-24 sm:right-5 z-40 group flex items-center gap-2 rounded-full border border-black/10 bg-[#111111] px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs font-display font-bold text-white shadow-xl hover:bg-[#FFA834] hover:text-black transition-all duration-300 active:scale-95 cursor-pointer"
          title="Go to top / सीधे ऊपर ले जाएँ"
        >
          <div className="flex items-center justify-center w-5 h-5 rounded-full bg-white/10 group-hover:bg-black/10 transition-colors">
            <ArrowUp className="w-3.5 h-3.5 text-[#FFA834] group-hover:text-black transition-transform group-hover:-translate-y-0.5" />
          </div>
          <span className="text-xs tracking-wider uppercase font-bold">
            Top
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
