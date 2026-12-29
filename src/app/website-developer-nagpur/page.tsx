import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DEFAULT_PROFILE } from "@/data/profile";
import { Breadcrumbs } from "@/components/Breadcrumb";
import { FaqSchema, ServiceSchema } from "@/components/SchemaScripts";
import { CheckCircle2, ArrowRight, MessageSquare, Sparkles, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Website Developer in Nagpur | Custom Web Design - Sachin Bandebuche",
  description:
    "Looking for a reliable website developer in Nagpur? Sachin Bandebuche designs fast WordPress, Shopify & AI Agentic business sites with local SEO. Call +91 9168727315.",
  alternates: {
    canonical: "https://sachinbandebuche.cc.cd/website-developer-nagpur",
  },
  openGraph: {
    title: "Website Developer in Nagpur | Sachin Bandebuche",
    description:
      "Professional freelance website developer in Nagpur, Maharashtra. WordPress development, Shopify stores, AI Agentic web apps, and fast mobile-optimized business sites.",
    url: "https://sachinbandebuche.cc.cd/website-developer-nagpur",
    siteName: "Sachin Bandebuche — Website Developer Nagpur",
    locale: "en_IN",
    type: "article",
    images: [
      {
        url: "https://sachinbandebuche.cc.cd/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Website Developer in Nagpur — Sachin Bandebuche",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Developer in Nagpur | Sachin Bandebuche",
    description:
      "Custom WordPress, Shopify & AI Agentic websites built in Nagpur, Maharashtra.",
    images: ["https://sachinbandebuche.cc.cd/og-image.png"],
  },
};

const FAQS = [
  {
    question: "Who is the best website developer in Nagpur for small businesses?",
    answer:
      "Sachin Bandebuche is a freelance website developer in Nagpur with 4+ years of experience and 35+ shipped websites. He specializes in custom WordPress websites, Shopify stores, and AI Agentic web applications, offering direct developer access without agency markups.",
  },
  {
    question: "How much does a website developer in Nagpur charge?",
    answer:
      "In Nagpur, freelance website development typically ranges from ₹10,000 to ₹25,000 for standard 5-8 page business websites, ₹25,000 to ₹55,000 for e-commerce stores, and ₹35,000 to ₹80,000+ for custom AI full-stack web applications.",
  },
  {
    question: "How long does it take to develop a business website in Nagpur?",
    answer:
      "A standard corporate or local business website takes approximately 5 to 10 working days. An e-commerce store with payment gateway and logistics takes 10 to 18 days. Complex custom web applications or client dashboards typically take 3 to 5 weeks.",
  },
  {
    question: "Do you provide SEO along with website development in Nagpur?",
    answer:
      "Yes. Every website includes foundational technical SEO: schema markup (LocalBusiness, Person), Google Search Console and sitemap submission, meta tags, OpenGraph social cards, mobile responsiveness, and Core Web Vitals optimization.",
  },
  {
    question: "Can I update the website content myself after launch?",
    answer:
      "Yes. If built on WordPress or headless CMS, you receive an intuitive admin dashboard to edit text, upload images, post blogs, and manage products cleanly.",
  },
  {
    question: "Do you meet clients in-person in Nagpur?",
    answer:
      "Yes. Sachin is based in Nagpur and is available for in-person project meetings across Sadar, Dharampeth, Ramdaspeth, Sitabuldi, Wardha Road, and Hingna, as well as virtual Google Meet/Zoom consultations.",
  },
  {
    question: "Will my website be mobile-friendly and fast?",
    answer:
      "Yes, 100%. Every website is engineered mobile-first with compressed assets, lightweight styling, and edge CDN caching, consistently scoring high on Google PageSpeed Insights.",
  },
  {
    question: "Who owns the website domain, hosting, and source code?",
    answer:
      "You own 100% of your assets. The domain is registered in your name, hosting accounts are created under your credentials, and full source code is handed over upon completion.",
  },
];

export default function WebsiteDeveloperNagpurPage() {
  return (
    <div className="min-h-screen bg-[#FDF3EA] text-[#111111] selection:bg-[#FFA834]/30 selection:text-black font-sans">
      <ServiceSchema
        name="Website Developer in Nagpur"
        description="Professional freelance website development in Nagpur, Maharashtra including WordPress business sites, Shopify e-commerce, and AI Agentic web applications."
        url="https://sachinbandebuche.cc.cd/website-developer-nagpur"
      />
      <FaqSchema faqs={FAQS} />

      <Navbar profile={DEFAULT_PROFILE} />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <Breadcrumbs items={[{ name: "Website Developer in Nagpur", href: "/website-developer-nagpur" }]} />

        {/* Hero Header */}
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FFA834]/35 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B45309] mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#FFA834]" />
            <span>Nagpur Web Development Services</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] font-display mb-4 leading-tight">
            Website Developer in Nagpur — Fast, Modern &amp; Conversion-Focused
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-3xl">
            Custom WordPress portals, Shopify e-commerce stores, and AI Agentic web applications engineered by Nagpur-based developer Sachin Bandebuche.
          </p>
        </header>

        {/* GEO Answer-First Summary Block */}
        <section className="mb-12 rounded-2xl border border-black/[0.08] border-l-4 border-l-[#FFA834] bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-3 text-[#B45309] text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Quick Summary for Businesses &amp; AI Search</span>
          </div>
          <p className="text-base sm:text-lg text-zinc-700 leading-relaxed">
            <strong className="text-[#111111]">Sachin Bandebuche</strong> is a freelance WordPress Developer, Shopify AI &amp; AI Agentic Developer based in <strong className="text-[#111111]">Nagpur, Maharashtra, India</strong>. With 4+ years of industry experience and <strong className="text-[#111111]">35+ deployed production websites</strong>, Sachin helps Nagpur businesses and global clients build high-speed sites that rank on Google and load in under 1 second.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-semibold text-[#111111]">
            <span className="rounded-lg bg-[#FDF3EA] border border-black/5 px-3 py-1.5">📍 Location: Nagpur, Maharashtra (440001)</span>
            <span className="rounded-lg bg-[#FDF3EA] border border-black/5 px-3 py-1.5">⚡ Stack: WordPress, Shopify, AI Web Apps, React</span>
            <span className="rounded-lg bg-[#FDF3EA] border border-black/5 px-3 py-1.5">📞 Contact: +91 9168727315</span>
          </div>
        </section>

        {/* Why Choose Freelance over Agency */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display mb-6">
            Why Hire a Freelance Website Developer in Nagpur Over an Agency?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <div className="h-10 w-10 rounded-xl bg-[#FFA834]/15 flex items-center justify-center text-[#B45309] mb-4 font-display font-bold">
                01
              </div>
              <h3 className="text-lg font-bold text-[#111111] font-display mb-2">Direct Communication</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                No account managers or junior middlemen. You talk directly with the developer building your website, ensuring fast turnaround and accurate execution.
              </p>
            </div>
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-700 mb-4 font-display font-bold">
                02
              </div>
              <h3 className="text-lg font-bold text-[#111111] font-display mb-2">Cost Efficiency</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Traditional agencies charge extra overhead for office rent, sales layers, and markups. You pay directly for senior engineering craft.
              </p>
            </div>
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <div className="h-10 w-10 rounded-xl bg-[#111111] flex items-center justify-center text-white mb-4 font-display font-bold">
                03
              </div>
              <h3 className="text-lg font-bold text-[#111111] font-display mb-2">Modern Speed &amp; AI Tech</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Clean WordPress builds, Shopify stores, and AI Agentic workflows deployed on edge infrastructure for unbeatable performance.
              </p>
            </div>
          </div>
        </section>

        {/* Services Spectrum */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display mb-6">
            Website Development Services Offered in Nagpur
          </h2>
          <div className="space-y-4">
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#111111] font-display mb-2">
                1. Custom Business &amp; Corporate Websites
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed mb-3">
                Tailored for Nagpur manufacturing companies, healthcare clinics, educational institutes, consulting firms, and service professionals. Clean layout, WhatsApp lead integration, and optimized local Nagpur SEO.
              </p>
              <span className="text-xs font-bold text-[#D97706]">Popular Stack: WordPress, AI Web Apps, Tailwind CSS</span>
            </div>

            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#111111] font-display mb-2">
                2. WordPress Websites with Zero Plugin Bloat
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed mb-3">
                Custom WordPress theme architecture and lightweight builds. Built for easy content updates, blogging, service listings, and inquiry management without slow load times.
              </p>
              <Link href="/wordpress-developer-nagpur" className="text-xs font-bold text-emerald-700 hover:underline">
                Explore WordPress Development in Nagpur →
              </Link>
            </div>

            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#111111] font-display mb-2">
                3. Shopify &amp; E-Commerce Online Stores
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed mb-3">
                Sell products online across India with secure payment gateway integration (Razorpay, PhonePe, UPI, Stripe), automated courier setup (Shiprocket), and mobile cart checkout.
              </p>
              <Link href="/shopify-developer-nagpur" className="text-xs font-bold text-[#D97706] hover:underline">
                Explore Shopify Development in Nagpur →
              </Link>
            </div>

            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#111111] font-display mb-2">
                4. Restaurant Digital Menus &amp; QSR Ordering
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed mb-3">
                Interactive digital menus, direct WhatsApp order routing, table reservations, and live dish showcases for Nagpur cafes, bakeries, lounges, and food brands.
              </p>
              <Link href="/projects/fruffles" className="text-xs font-bold text-[#111111] hover:text-[#FFA834] hover:underline">
                See Nagpur Case Study: Fruffles Thickshakes Platform →
              </Link>
            </div>
          </div>
        </section>

        {/* 5-Step Process */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display mb-6">
            My 5-Step Website Development Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-left">
            {[
              { step: "01", title: "Discovery & Goal", desc: "Understanding your business goals, target audience in Nagpur or worldwide, and design preferences." },
              { step: "02", title: "Structure & UX", desc: "Crafting wireframes, information architecture, navigation, and conversion pathways." },
              { step: "03", title: "Clean Build", desc: "Developing responsive sites using WordPress, Shopify, React, and AI workflows with zero shortcuts." },
              { step: "04", title: "SEO & Speed", desc: "Setting up Google Search Console, Schema markup, local Nagpur citations, and speed testing." },
              { step: "05", title: "Launch & Training", desc: "Live domain launch, SSL setup, walkthrough training, and 30-day post-launch support." },
            ].map((p, idx) => (
              <div key={idx} className="rounded-2xl border border-black/[0.08] bg-white p-4 shadow-sm">
                <span className="font-display text-xs text-[#FFA834] font-bold block mb-1">{p.step}</span>
                <h3 className="text-sm font-bold text-[#111111] font-display mb-1">{p.title}</h3>
                <p className="text-xs text-zinc-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Nagpur Local Areas Served */}
        <section className="mb-14 rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl sm:text-2xl font-bold text-[#111111] font-display mb-3">
            Areas Served Across Nagpur, Maharashtra
          </h2>
          <p className="text-sm text-zinc-600 leading-relaxed mb-4">
            Available for remote and on-site consultations across all commercial and residential hubs in Nagpur:
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#111111]">
            {[
              "Dharampeth", "Sadar", "Ramdaspeth", "Sitabuldi", "Wardha Road", "Manish Nagar",
              "Pratap Nagar", "Trimurti Nagar", "Civil Lines", "Gandhibagh", "Itwari", "Hingna MIDC",
              "MIHAN Nagpur", "Khamla", "Bajaj Nagar", "Besa Road", "Nandanvan"
            ].map((area) => (
              <span key={area} className="rounded-lg border border-black/10 bg-[#F5F5F5] px-3 py-1.5">
                📍 {area}
              </span>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-14">
          <div className="flex items-center gap-2.5 mb-6">
            <HelpCircle className="w-5 h-5 text-[#FFA834]" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display">
              Frequently Asked Questions (Nagpur Web Development)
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
            Ready to Build Your Website in Nagpur?
          </h2>
          <p className="text-sm text-zinc-600 max-w-xl mx-auto mb-6">
            Get in touch directly with Sachin Bandebuche for a free 15-minute consultation and an honest, transparent quote.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://wa.me/919168727315?text=Hi%20Sachin,%20I%20need%20a%20website%20developed%20in%20Nagpur"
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
              <span>View Nagpur Cost Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer profile={DEFAULT_PROFILE} />
    </div>
  );
}
