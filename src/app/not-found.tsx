import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DEFAULT_PROFILE } from "@/data/profile";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FDF3EA] text-[#111111] selection:bg-[#FFA834]/30 selection:text-black font-sans flex flex-col justify-between">
      <Navbar profile={DEFAULT_PROFILE} />

      <main className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto text-center my-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#FFA834]/35 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B45309] mb-4 shadow-sm">
          <span>Error 404 • Page Not Found</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#111111] font-display mb-4 leading-tight">
          Looking for a Website Developer in Nagpur?
        </h1>

        <p className="text-base text-zinc-600 leading-relaxed mb-8">
          The page you are looking for has moved or does not exist. Explore our Nagpur web development services or visit the live project index:
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#111111] hover:bg-[#FFA834] text-white hover:text-[#111111] px-6 py-3 text-xs sm:text-sm font-bold transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Go to Homepage</span>
          </Link>

          <Link
            href="/website-developer-nagpur"
            className="inline-flex items-center gap-2 rounded-xl border border-black/15 bg-white hover:bg-[#111111] text-[#111111] hover:text-white px-5 py-3 text-xs sm:text-sm font-bold transition-all"
          >
            <span>Nagpur Web Services</span>
          </Link>

          <Link
            href="/website-design-cost-nagpur"
            className="inline-flex items-center gap-2 rounded-xl border border-black/15 bg-white hover:bg-[#111111] text-[#111111] hover:text-white px-5 py-3 text-xs sm:text-sm font-bold transition-all"
          >
            <span>Cost Guide</span>
          </Link>
        </div>

        <div className="p-4 rounded-2xl border border-black/10 bg-white text-xs sm:text-sm text-zinc-600 shadow-sm">
          Need immediate assistance?{" "}
          <a
            href="https://wa.me/919168727315"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-600 hover:underline font-bold"
          >
            Chat with Sachin on WhatsApp (+91 9168727315)
          </a>
        </div>
      </main>

      <Footer profile={DEFAULT_PROFILE} />
    </div>
  );
}
