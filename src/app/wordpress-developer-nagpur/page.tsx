import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DEFAULT_PROFILE } from "@/data/profile";
import { Breadcrumbs } from "@/components/Breadcrumb";
import { FaqSchema, ServiceSchema } from "@/components/SchemaScripts";
import { CheckCircle2, ArrowRight, MessageSquare, HelpCircle, Layers, Zap, Shield, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "WordPress Developer in Nagpur | Custom Themes & WooCommerce - Sachin Bandebuche",
  description:
    "Looking for a reliable WordPress developer in Nagpur? Sachin Bandebuche builds clean, fast, mobile-friendly WordPress websites with zero plugin bloat. Call +91 9168727315.",
  alternates: {
    canonical: "https://sachinbandebuche.cc.cd/wordpress-developer-nagpur",
  },
  openGraph: {
    title: "WordPress Developer in Nagpur | Sachin Bandebuche",
    description:
      "Expert WordPress developer based in Nagpur, Maharashtra. Custom theme development, speed optimization, ACF, CPTs, and WooCommerce stores.",
    url: "https://sachinbandebuche.cc.cd/wordpress-developer-nagpur",
    siteName: "Sachin Bandebuche — Website Developer Nagpur",
    locale: "en_IN",
    type: "article",
    images: [
      {
        url: "https://sachinbandebuche.cc.cd/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "WordPress Developer in Nagpur — Sachin Bandebuche",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WordPress Developer in Nagpur | Sachin Bandebuche",
    description:
      "Custom WordPress themes, WooCommerce stores, ACF & CPTs in Nagpur, Maharashtra.",
    images: ["https://sachinbandebuche.cc.cd/og-image.png"],
  },
};

const FAQS = [
  {
    question: "Why should I hire Sachin Bandebuche for WordPress development in Nagpur?",
    answer:
      "Unlike developers who install 40+ plugins that slow down your website, Sachin builds lean, custom WordPress websites using custom post types, ACF, or lightweight page builders. This guarantees faster loading speeds, lower vulnerability risks, and a simpler editing experience.",
  },
  {
    question: "How much does a WordPress website cost in Nagpur?",
    answer:
      "A professionally developed custom WordPress business website in Nagpur typically costs between ₹12,000 and ₹30,000, depending on pages and custom features. A WooCommerce store starts around ₹25,000 to ₹50,000.",
  },
  {
    question: "Can I easily edit text and images on my WordPress website myself?",
    answer:
      "Yes. You receive an easy-to-use admin panel where you can update text, swap photos, publish blog articles, and add new services in seconds without touching any code.",
  },
  {
    question: "How do you make WordPress websites fast and secure?",
    answer:
      "We implement Redis/object caching, lightweight asset loading, WebP image compression, Cloudflare CDN integration, secure SSL configuration, and security hardening to keep your WordPress site fast and protected.",
  },
  {
    question: "Can you fix or redesign my existing slow WordPress site in Nagpur?",
    answer:
      "Yes. We specialize in WordPress speed audits, plugin cleanup, database optimization, broken link repairs, mobile responsiveness fixes, and complete visual revamps.",
  },
  {
    question: "Do you build WooCommerce online stores in Nagpur?",
    answer:
      "Yes. We design and launch WooCommerce stores with Indian payment gateways (Razorpay, Cashfree, UPI, Paytm), shipping rate rules, customer invoice generators, and order notifications.",
  },
  {
    question: "How long does WordPress website development take?",
    answer:
      "Standard 5 to 8-page WordPress business websites take approximately 6 to 10 business days. E-commerce WooCommerce stores take about 12 to 18 business days.",
  },
  {
    question: "Will my WordPress website rank on Google in Nagpur?",
    answer:
      "Yes. Every build includes technical on-page SEO: clean permalinks, XML sitemaps, RankMath/Yoast setup, Schema.org structured data, and local Nagpur keyword alignment.",
  },
];

export default function WordPressDeveloperNagpurPage() {
  return (
    <div className="min-h-screen bg-[#FDF3EA] text-[#111111] selection:bg-[#FFA834]/30 selection:text-black font-sans">
      <ServiceSchema
        name="WordPress Developer in Nagpur"
        description="Custom WordPress theme development, WooCommerce online stores, speed optimization, and local SEO in Nagpur by freelance engineer Sachin Bandebuche."
        url="https://sachinbandebuche.cc.cd/wordpress-developer-nagpur"
      />
      <FaqSchema faqs={FAQS} />

      <Navbar profile={DEFAULT_PROFILE} />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <Breadcrumbs items={[{ name: "WordPress Developer in Nagpur", href: "/wordpress-developer-nagpur" }]} />

        {/* Hero Header */}
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FFA834]/35 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B45309] mb-3 shadow-sm">
            <Layers className="w-3.5 h-3.5 text-[#FFA834]" />
            <span>WordPress Solutions • Nagpur, Maharashtra</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] font-display mb-4 leading-tight">
            WordPress Developer in Nagpur — Clean Code, High Speed &amp; Zero Bloat
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-3xl">
            Custom WordPress themes, LMS portals, and WooCommerce platforms engineered to load under 1 second, rank locally on Google, and convert visitors into inquiries.
          </p>
        </header>

        {/* GEO Answer-First Summary Block */}
        <section className="mb-12 rounded-2xl border border-black/[0.08] border-l-4 border-l-[#FFA834] bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-3 text-[#B45309] text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Direct Summary for Nagpur Businesses &amp; Search Engines</span>
          </div>
          <p className="text-base sm:text-lg text-zinc-700 leading-relaxed">
            <strong className="text-[#111111]">Sachin Bandebuche</strong> is an experienced freelance WordPress developer based in <strong className="text-[#111111]">Nagpur, India</strong>. He builds lightweight, SEO-optimized, and secure WordPress websites (including portals like <em>Digital Azadi LMS</em>, <em>Medilife Online Pharmacy</em>, and <em>Abbydraw Design Studio</em>) featuring clean code architecture, sub-second load times, and custom ACF/CPT controls.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-semibold text-[#111111]">
            <span className="rounded-lg bg-[#FDF3EA] border border-black/5 px-3 py-1.5">📍 City: Nagpur, Maharashtra</span>
            <span className="rounded-lg bg-[#FDF3EA] border border-black/5 px-3 py-1.5">🛠 Stack: Custom Themes, CPT &amp; ACF, WooCommerce</span>
            <span className="rounded-lg bg-[#FDF3EA] border border-black/5 px-3 py-1.5">📱 WhatsApp: +91 9168727315</span>
          </div>
        </section>

        {/* Problem vs Solution */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display mb-6">
            The Problem with Typical WordPress Websites (And How We Fix It)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-black/[0.08] border-l-4 border-l-rose-500 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-rose-700 font-display mb-2">Common Problem: Heavy Bloat</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Many developers install 30 to 50 unnecessary plugins and bloated themes. The result is a slow website taking 6+ seconds to load.
              </p>
            </div>
            <div className="rounded-2xl border border-black/[0.08] border-l-4 border-l-emerald-500 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-emerald-700 font-display mb-2">Our Solution: Clean Stack</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                We use minimal verified plugins, Custom Post Types (CPTs), ACF, lightweight CSS, and server-level caching so pages load under 1 second.
              </p>
            </div>
            <div className="rounded-2xl border border-black/[0.08] border-l-4 border-l-[#FFA834] bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#B45309] font-display mb-2">Result: Higher Rankings</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Google rewards fast sites passing Core Web Vitals. Clean WordPress builds consistently outrank sluggish templates in local Nagpur searches.
              </p>
            </div>
          </div>
        </section>

        {/* WordPress Services Offered */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display mb-6">
            Custom WordPress Development Services in Nagpur
          </h2>
          <div className="space-y-4">
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#111111] font-display mb-2">
                1. Custom Business Websites on WordPress
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed mb-3">
                Built for Nagpur doctors, agencies, manufacturing firms, chartered accountants, real estate brands, and consultancies with fast inquiry forms and WhatsApp lead routing.
              </p>
              <span className="text-xs font-bold text-emerald-700">Included: Mobile optimization, Google Analytics, SSL, and Contact Forms</span>
            </div>

            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#111111] font-display mb-2">
                2. WooCommerce E-Commerce Store Development
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed mb-3">
                Complete online store functionality on WordPress integrated with Razorpay, Cashfree, UPI, shipping modules, and Indian GST billing.
              </p>
              <Link href="/ecommerce-website-development-nagpur" className="text-xs font-bold text-[#D97706] hover:underline">
                Read more about our Nagpur E-Commerce Development →
              </Link>
            </div>

            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#111111] font-display mb-2">
                3. WordPress Speed Optimization &amp; Security Hardening
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed mb-3">
                If your existing WordPress website is slow, we audit queries, remove redundant scripts, compress media assets, and enforce firewall hardening.
              </p>
              <span className="text-xs font-bold text-[#111111]">Target Benchmark: 90+ Score on Google PageSpeed Insights</span>
            </div>
          </div>
        </section>

        {/* Technical Features Strip */}
        <section className="mb-14 rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl sm:text-2xl font-bold text-[#111111] font-display mb-5">
            Technical Standards Included with Every Nagpur WordPress Project
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-left">
            <div className="p-4 rounded-xl bg-[#F5F5F5] border border-black/5">
              <Zap className="w-5 h-5 text-emerald-600 mb-2" />
              <h3 className="text-sm font-bold text-[#111111] font-display">Sub-1s LCP</h3>
              <p className="text-xs text-zinc-600 mt-1">Ultra-fast server response and compressed assets.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#F5F5F5] border border-black/5">
              <Search className="w-5 h-5 text-[#FFA834] mb-2" />
              <h3 className="text-sm font-bold text-[#111111] font-display">RankMath / Yoast SEO</h3>
              <p className="text-xs text-zinc-600 mt-1">Sitemaps, OpenGraph cards, and schema tags.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#F5F5F5] border border-black/5">
              <Shield className="w-5 h-5 text-[#111111] mb-2" />
              <h3 className="text-sm font-bold text-[#111111] font-display">Security Guard</h3>
              <p className="text-xs text-zinc-600 mt-1">Anti-spam, firewall rules, SSL certificate.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#F5F5F5] border border-black/5">
              <Layers className="w-5 h-5 text-emerald-600 mb-2" />
              <h3 className="text-sm font-bold text-[#111111] font-display">100% Mobile Fluid</h3>
              <p className="text-xs text-zinc-600 mt-1">Flawless across desktop, tablet, and smartphones.</p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-14">
          <div className="flex items-center gap-2.5 mb-6">
            <HelpCircle className="w-5 h-5 text-[#FFA834]" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display">
              WordPress Development FAQs (Nagpur)
            </h2>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 shadow-sm">
                <h3 className="text-base font-bold text-[#111111] font-display mb-2">
                  {faq.question}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="rounded-3xl border-2 border-[#FFA834]/40 bg-white p-8 sm:p-10 text-center shadow-md">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display mb-2">
            Build a Fast WordPress Website in Nagpur
          </h2>
          <p className="text-sm text-zinc-600 max-w-xl mx-auto mb-6">
            Discuss your requirements with Sachin Bandebuche and get a personalized project roadmap and quote.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://wa.me/919168727315?text=Hi%20Sachin,%20I%20need%20a%20WordPress%20developer%20in%20Nagpur"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 text-xs sm:text-sm font-bold tracking-wide transition-all shadow-sm"
            >
              <MessageSquare className="w-4 h-4 text-white" />
              <span>WhatsApp: +91 9168727315</span>
            </a>
            <Link
              href="/website-design-cost-nagpur"
              className="inline-flex items-center gap-2 rounded-xl border border-black/15 bg-[#F5F5F5] hover:bg-[#111111] text-[#111111] hover:text-white px-5 py-3 text-xs sm:text-sm font-bold transition-all"
            >
              <span>Compare Nagpur Pricing</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer profile={DEFAULT_PROFILE} />
    </div>
  );
}
