"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon, MailIcon } from "./Icons";
import { Briefcase } from "lucide-react";

interface FloatingDockProps {
  socials: {
    github: string;
    linkedin: string;
    whatsapp: string;
    email: string;
    resume?: string;
  };
}

interface DockItem {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
  external?: boolean;
}

export function FloatingDock({ socials }: FloatingDockProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const items: DockItem[] = [
    {
      id: "github",
      label: "GitHub",
      href: socials.github,
      icon: <GitHubIcon className="w-4 h-4" />,
      external: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: socials.linkedin,
      icon: <LinkedInIcon className="w-4 h-4" />,
      external: true,
    },
    {
      id: "whatsapp",
      label: "WhatsApp (+91 9168727315)",
      href: socials.whatsapp,
      icon: <WhatsAppIcon className="w-4 h-4 text-emerald-400" />,
      external: true,
    },
    {
      id: "email",
      label: "Email",
      href: socials.email,
      icon: <MailIcon className="w-4 h-4" />,
      external: false,
    },
    {
      id: "portfolio",
      label: "Portfolio",
      href: "https://websitelink.cc.cd/",
      icon: <Briefcase className="w-4 h-4 text-[#FFA834]" />,
      external: true,
    },
  ];

  return (
    <aside aria-label="Quick social connections" className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] sm:bottom-6 left-1/2 -translate-x-1/2 z-40">
      <motion.nav
        aria-label="Floating social dock"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex h-11 sm:h-12 items-center gap-0.5 sm:gap-1.5 rounded-full border border-white/10 bg-[#111111]/95 px-2 sm:px-3 backdrop-blur-xl shadow-[0_10px_28px_rgba(17,17,17,0.28)]"
      >
        {items.map((item) => (
          <div
            key={item.id}
            className="relative"
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* Tooltip reveal */}
            <AnimatePresence>
              {hoveredId === item.id && (
                <motion.div
                  initial={{ opacity: 0, y: 4, scale: 0.95 }}
                  animate={{ opacity: 1, y: -8, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="pointer-events-none hidden sm:block absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/15 bg-black/90 px-2.5 py-0.5 text-[10px] font-sans uppercase tracking-wider text-white shadow-xl backdrop-blur-md"
                >
                  {item.label}
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rotate-45 border-b border-r border-white/15 bg-black/90" />
                </motion.div>
              )}
            </AnimatePresence>

            <motion.a
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              aria-label={item.label}
              whileHover={{ scale: 1.12, y: -1 }}
              whileTap={{ scale: 0.94 }}
              className="relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full text-zinc-300 transition-colors hover:bg-white/[0.1] hover:text-white"
            >
              {item.icon}
            </motion.a>
          </div>
        ))}
      </motion.nav>
    </aside>
  );
}
