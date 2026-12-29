import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DEFAULT_PROFILE } from "@/data/profile";
import { WORK_EXPERIENCE } from "@/data/experience";
import { Breadcrumbs } from "@/components/Breadcrumb";
import { MapPin, Mail, Phone, MessageSquare, CheckCircle2, ArrowRight, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About Sachin Bandebuche | Website Developer in Nagpur, Maharashtra",
  description:
    "Meet Sachin Bandebuche, WordPress Developer, Shopify AI & AI Agentic Developer based in Nagpur with 4+ years of experience and 35+ deployed production websites. Contact +91 9168727315.",
  alternates: {
    canonical: "https://sachinbandebuche.cc.cd/about",
  },
  openGraph: {
    title: "About Sachin Bandebuche — Website Developer in Nagpur",
    description:
      "WordPress Developer, Shopify AI & AI Agentic Developer based in Nagpur, India. Learn about Sachin's engineering approach, experience, and contact details.",
    url: "https://sachinbandebuche.cc.cd/about",
    siteName: "Sachin Bandebuche — Website Developer Nagpur",
    locale: "en_IN",
    type: "profile",
    images: [
      {
        url: "https://sachinbandebuche.cc.cd/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "About Sachin Bandebuche — WordPress, Shopify & AI Agentic Developer in Nagpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Sachin Bandebuche — Website Developer in Nagpur",
    description:
      "WordPress Developer, Shopify AI & AI Agentic Developer based in Nagpur, India. 4+ years experience, 35+ live sites.",
    images: ["https://sachinbandebuche.cc.cd/og-image.png"],
  },
};

export default function AboutPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sachin Bandebuche",
    jobTitle: "WordPress Developer, Shopify AI & AI Agentic Developer",
    description:
      "Sachin Bandebuche is a WordPress Developer, Shopify AI & AI Agentic Developer based in Nagpur, Maharashtra, India specializing in WordPress, Shopify, AI workflows, and e-commerce platforms.",
    url: "https://sachinbandebuche.cc.cd/about",
    image: "https://sachinbandebuche.cc.cd/ai-developer-hero.jpg",
    email: "sachinbandebuche@gmail.com",
    telephone: "+91 9168727315",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nagpur",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    sameAs: [
      "https://github.com/Bandebuche",
      "https://www.linkedin.com/in/sachin-bandebuche-47b1a8257",
      "https://sbresume.lovable.app/",
    ],
  };

  return (
    <div className="min-h-screen bg-[#FDF3EA] text-[#111111] selection:bg-[#FFA834]/30 selection:text-black font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <Navbar profile={DEFAULT_PROFILE} />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <Breadcrumbs items={[{ name: "About Sachin Bandebuche", href: "/about" }]} />

        {/* Header */}
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FFA834]/35 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B45309] mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#FFA834]" />
            <span>Developer Profile &amp; Biography</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] font-display mb-4 leading-tight">
            About Sachin Bandebuche — Website Developer in Nagpur
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed">
            WordPress Developer, Shopify AI Developer &amp; AI Agentic Developer helping Nagpur businesses and global clients engineer fast, high-converting digital products.
          </p>
        </header>

        {/* NAP Fact Card */}
        <section className="mb-10 rounded-2xl border border-black/[0.08] border-l-4 border-l-[#FFA834] bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="text-xs font-bold text-[#B45309] uppercase tracking-wider mb-4">
            Official Developer Information (NAP Details)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-zinc-700">
              <span className="text-zinc-500 font-medium">Name:</span>
              <strong className="text-[#111111] font-bold">Sachin Bandebuche</strong>
            </div>
            <div className="flex items-center gap-2 text-zinc-700">
              <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-medium text-[#111111]">Nagpur, Maharashtra, India (440001)</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-700">
              <Phone className="w-4 h-4 text-[#D97706] shrink-0" />
              <a href="tel:+919168727315" className="font-bold text-[#111111] hover:text-[#FFA834] underline">
                +91 9168727315
              </a>
            </div>
            <div className="flex items-center gap-2 text-zinc-700">
              <Mail className="w-4 h-4 text-[#D97706] shrink-0" />
              <a href="mailto:sachinbandebuche@gmail.com" className="font-bold text-[#111111] hover:text-[#FFA834] underline break-all">
                sachinbandebuche@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-2 text-zinc-700">
              <span className="text-zinc-500 font-medium">Experience:</span>
              <span className="font-bold text-[#111111]">4+ Years in Full-Stack Web Development</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-700">
              <span className="text-zinc-500 font-medium">Shipped:</span>
              <span className="font-bold text-[#111111]">35+ Live Production Websites</span>
            </div>
          </div>
        </section>

        {/* Story, Philosophy & Experience */}
        <article className="space-y-8 text-sm sm:text-base text-zinc-700 leading-relaxed mb-12">
          <section className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-[#111111] font-display mb-3">
              Who I Am &amp; What I Do
            </h2>
            <p className="mb-4 text-zinc-600">
              I am an independent WordPress Developer, Shopify AI Developer &amp; AI Agentic Developer based in Nagpur, Maharashtra. Over the past 4+ years, I have built high-converting corporate WordPress websites, Shopify e-commerce stores, and AI-powered web portals for clients across India and worldwide.
            </p>
            <p className="text-zinc-600">
              My goal is simple: <strong className="text-[#111111]">to make modern high-speed web engineering accessible to businesses without bloated agency pricing.</strong> Every website I ship is engineered for sub-second speed, flawless mobile usability, and high visibility on Google search.
            </p>
          </section>

          <section className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-[#111111] font-display mb-4">
              Core Engineering Philosophy
            </h2>
            <ul className="space-y-3 text-zinc-600">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#111111]">Performance-First:</strong> No sluggish 8-second page loads. Clean WordPress architecture, image optimization, and edge CDN delivery keep load times under 1 second.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#111111]">Transparent Communication:</strong> You work directly with me. No junior interns, no account managers, and no inflated agency markups.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#111111]">Full Asset Ownership:</strong> You own 100% of your domain, hosting, and code from day one with zero lock-in.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#111111]">Modern Technical SEO:</strong> Structured schema markup, Google Search Console indexing, and local keyword alignment baked into every build.
                </span>
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-[#111111] font-display mb-4">
              Work Experience
            </h2>
            <div className="space-y-3">
              {WORK_EXPERIENCE.map((item) => (
                <div
                  key={item.id}
                  className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 rounded-xl border border-black/[0.07] bg-[#FAFAFA] px-4 py-3.5 border-l-4 ${
                    item.current ? "border-l-[#FFA834]" : "border-l-[#111111]/25"
                  }`}
                >
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#111111] font-display">
                      {item.role}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-zinc-600">
                      {item.company}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] sm:text-xs font-bold shrink-0 self-start sm:self-center whitespace-nowrap ${
                      item.current
                        ? "bg-emerald-500/10 text-emerald-700 border border-emerald-500/25"
                        : "bg-[#FDF3EA] text-[#B45309] border border-[#FFA834]/30"
                    }`}
                  >
                    {item.period}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-[#111111] font-display mb-4">
              Tech Stack &amp; Toolchain
            </h2>
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              {[
                "WordPress", "Shopify", "AI", "AI Agentic Developer", "Shopify Liquid",
                "WooCommerce", "React", "TypeScript", "Tailwind CSS", "FastAPI & Python",
                "PostgreSQL / Supabase", "Vercel Edge", "Cloudflare CDN", "Razorpay / UPI",
                "Shiprocket API", "Git / GitHub"
              ].map((t) => (
                <span key={t} className="rounded-lg border border-black/10 bg-[#F5F5F5] px-3 py-1.5 text-[#111111]">
                  {t}
                </span>
              ))}
            </div>
          </section>
        </article>

        {/* Bottom CTA */}
        <section className="rounded-3xl border-2 border-[#FFA834]/40 bg-white p-8 sm:p-10 text-center shadow-md">
          <h2 className="text-2xl font-bold text-[#111111] font-display mb-2">
            Let&apos;s Connect in Nagpur
          </h2>
          <p className="text-sm text-zinc-600 max-w-xl mx-auto mb-6">
            Whether you need a custom WordPress portal, Shopify store, or AI Agentic web application, I am ready to collaborate.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://wa.me/919168727315?text=Hi%20Sachin,%20I%20would%20like%20to%20discuss%20a%20website%20project%20in%20Nagpur"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 text-xs sm:text-sm font-bold tracking-wide transition-all shadow-sm"
            >
              <MessageSquare className="w-4 h-4 text-white" />
              <span>WhatsApp: +91 9168727315</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-black/15 bg-[#F5F5F5] hover:bg-[#111111] text-[#111111] hover:text-white px-5 py-3 text-xs sm:text-sm font-bold transition-all"
            >
              <span>Contact Page</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer profile={DEFAULT_PROFILE} />
    </div>
  );
}
