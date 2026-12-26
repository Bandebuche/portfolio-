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
          className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] left-3 sm:bottom-6 sm:left-6 z-40 group flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border-2 border-[#FFA834] bg-[#111111]/95 text-[#FFA834] shadow-[0_10px_28px_rgba(17,17,17,0.28)] backdrop-blur-xl hover:bg-[#FFA834] hover:text-[#111111] hover:-translate-y-0.5 transition-all duration-200 active:scale-95 cursor-pointer"
          title="Back to top"
        >
          <ArrowUp className="w-5 h-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
