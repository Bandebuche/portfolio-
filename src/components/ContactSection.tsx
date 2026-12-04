"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MailIcon, ArrowUpRightIcon, WhatsAppIcon, ResumeIcon } from "./Icons";
import { Profile } from "@/types/portfolio";
import { Copy, Check, Terminal } from "lucide-react";

interface ContactSectionProps {
  profile: Profile;
}

export function ContactSection({ profile }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="relative overflow-hidden rounded-3xl border border-black/[0.08] bg-white p-8 sm:p-14 text-center shadow-sm"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#FFA834]/35 bg-[#FDF3EA] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B45309] mb-4 font-sans">
          <Terminal className="w-3.5 h-3.5 text-[#FFA834]" />
          <span>Website Developer in Nagpur • Local &amp; Global Projects</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#111111] font-display max-w-2xl mx-auto mb-4">
          Ready to build your next{" "}
          <span className="text-[#D97706]">website or web application</span>?
        </h2>

        <p className="text-sm sm:text-base text-zinc-600 max-w-xl mx-auto mb-9 leading-relaxed font-sans">
          Based in Nagpur, Maharashtra. Available for in-person meetings in Sadar, Dharampeth, Ramdaspeth, and Wardha Road, as well as worldwide remote consulting.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 font-sans">
          <a
            href={`mailto:${profile.email}?subject=Project%20Inquiry%20-%20WordPress%20/%20Shopify%20/%20AI%20Web%20App`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#111111] hover:bg-[#FFA834] px-6 py-3 text-xs sm:text-sm font-bold tracking-wide text-white hover:text-[#111111] shadow-sm transition-all active:scale-95"
          >
            <MailIcon className="w-4 h-4" />
            <span>Send Email</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-xl border border-black/15 bg-[#F5F5F5] hover:bg-[#FDF3EA] px-4 py-3 text-xs sm:text-sm font-semibold text-[#111111] transition-all active:scale-95 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700 font-bold">Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-zinc-500" />
                <span>{profile.email}</span>
              </>
            )}
          </button>

          <a
            href={profile.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            title="Chat on WhatsApp: +91 9168727315"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-sm transition-all active:scale-95"
          >
            <WhatsAppIcon className="w-4 h-4 text-white" />
            <span>WhatsApp (+91 9168727315)</span>
          </a>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-black/15 bg-white hover:bg-[#111111] px-5 py-3 text-xs sm:text-sm font-bold text-[#111111] hover:text-white transition-all active:scale-95"
          >
            <ResumeIcon className="w-3.5 h-3.5 text-[#FFA834]" />
            <span>View Resume</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
