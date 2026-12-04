"use client";

import React, { useState } from "react";
import { ArrowUpRight, Send, CheckCircle2, MessageSquare } from "lucide-react";
import { submitLead } from "@/lib/leads";

interface StartProjectCardProps {
  sourcePage?: string;
}

export function StartProjectCard({ sourcePage = "/" }: StartProjectCardProps) {
  const [formData, setFormData] = useState({ name: "", contact: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.contact.trim() || submitting) return;

    setSubmitting(true);
    setErrorMsg(null);

    try {
      const saved = await submitLead({
        name: formData.name,
        contact: formData.contact,
        message: formData.message,
        sourcePage,
      });
      setSubmittedName(saved.name);
      setFormData({ name: "", contact: "", message: "" });
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to send inquiry right now. Please try WhatsApp below."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col justify-between h-full p-6 sm:p-7 rounded-2xl bg-[#111111] text-white shadow-xl border border-white/10">
      {/* Top Header */}
      <div className="flex items-start justify-between gap-2 mb-5">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-[#FFA834] uppercase font-sans block mb-1">
            SAY HELLO!
          </span>
          <h3 className="text-xl font-bold font-display text-white">
            Start a Project
          </h3>
        </div>
        <a
          href="mailto:sachinbandebuche@gmail.com"
          aria-label="Send direct email"
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#FFA834] text-[#FFA834] hover:text-[#111111] flex items-center justify-center transition-colors shrink-0"
        >
          <ArrowUpRight className="w-5 h-5" />
        </a>
      </div>

      {/* Confirmation Banner or Active Form */}
      {submittedName ? (
        <div className="my-auto rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-left space-y-3 mb-6">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm font-display">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>Inquiry Received!</span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed font-sans">
            Thank you, <strong className="text-white">{submittedName}</strong>. Your inquiry has been saved directly to Sachin&apos;s inbox and he will reach out shortly.
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <a
              href={`https://wa.me/919168727315?text=${encodeURIComponent(
                `Hi Sachin, I just submitted my inquiry (${submittedName}) on your website.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#111111] px-3.5 py-2 text-xs font-bold transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Chat on WhatsApp Too</span>
            </a>
            <button
              type="button"
              onClick={() => setSubmittedName(null)}
              className="inline-flex items-center rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-zinc-200 px-3 py-2 text-xs font-semibold transition-colors cursor-pointer"
            >
              Send Another
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleInquirySubmit} className="space-y-3 font-sans mb-6">
          <div>
            <input
              type="text"
              required
              maxLength={120}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Your Name *"
              aria-label="Your Name"
              className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-400 focus:border-[#FFA834] focus:bg-white/[0.1] focus:outline-none transition-all"
            />
          </div>
          <div>
            <input
              type="text"
              required
              maxLength={180}
              value={formData.contact}
              onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              placeholder="WhatsApp / Email *"
              aria-label="WhatsApp or Email"
              className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-400 focus:border-[#FFA834] focus:bg-white/[0.1] focus:outline-none transition-all"
            />
          </div>
          <div>
            <textarea
              rows={2}
              maxLength={2000}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Project idea (Shopify, AI Agentic, WordPress)..."
              aria-label="Project Details"
              className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-400 focus:border-[#FFA834] focus:bg-white/[0.1] focus:outline-none transition-all resize-none"
            />
          </div>

          {errorMsg && (
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFA834] hover:bg-white text-[#111111] px-4 py-3 text-xs sm:text-sm font-bold transition-all active:scale-[0.98] disabled:opacity-60 cursor-pointer"
          >
            <span>{submitting ? "Sending Inquiry..." : "Send Inquiry"}</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      )}

      {/* Direct Email & Phone Footer */}
      <div className="pt-4 border-t border-white/10">
        <a
          href="mailto:sachinbandebuche@gmail.com"
          data-allow-copy="true"
          className="text-xs sm:text-sm font-bold text-white hover:text-[#FFA834] transition-colors font-display block truncate"
          title="sachinbandebuche@gmail.com"
        >
          sachinbandebuche@gmail.com
        </a>
        <a
          href="tel:+919168727315"
          className="text-xs text-zinc-400 hover:text-white mt-1 font-sans block"
        >
          <span data-allow-copy="true">+91 9168727315</span> • WhatsApp &amp; Direct Line
        </a>
      </div>
    </div>
  );
}
