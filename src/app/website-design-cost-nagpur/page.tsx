import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DEFAULT_PROFILE } from "@/data/profile";
import { Breadcrumbs } from "@/components/Breadcrumb";
import { FaqSchema, ServiceSchema } from "@/components/SchemaScripts";
import { CheckCircle2, ArrowRight, MessageSquare, HelpCircle, IndianRupee, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Website Design Cost in Nagpur (2026 Pricing Guide) - Sachin Bandebuche",
  description:
    "How much does a website cost in Nagpur? Transparent 2026 pricing guide for WordPress business websites (₹10k-₹25k), Shopify e-commerce (₹25k-₹55k) & AI Agentic web apps. Zero hidden fees.",
  alternates: {
    canonical: "https://sachinbandebuche.cc.cd/website-design-cost-nagpur",
  },
  openGraph: {
    title: "Website Design Cost in Nagpur (2026 Price Guide) | Sachin Bandebuche",
    description:
      "Honest, transparent website development pricing in Nagpur. Compare costs for WordPress portals, Shopify stores, and AI Agentic web applications.",
    url: "https://sachinbandebuche.cc.cd/website-design-cost-nagpur",
    siteName: "Sachin Bandebuche — Website Developer Nagpur",
    locale: "en_IN",
    type: "article",
    images: [
      {
        url: "https://sachinbandebuche.cc.cd/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Website Design Cost in Nagpur (2026 Guide) — Sachin Bandebuche",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Design Cost in Nagpur (2026 Price Guide)",
    description:
      "Transparent Nagpur website pricing for WordPress, Shopify & AI Agentic web apps.",
    images: ["https://sachinbandebuche.cc.cd/og-image.png"],
  },
};

const FAQS = [
  {
    question: "How much does a standard business website cost in Nagpur in 2026?",
    answer:
      "A standard 5 to 7-page responsive business website in Nagpur typically costs between ₹10,000 and ₹25,000 when hiring an experienced freelance developer like Sachin Bandebuche. Nagpur agencies often charge ₹30,000 to ₹60,000 for the same deliverable due to company overhead.",
  },
  {
    question: "How much does an e-commerce website cost in Nagpur?",
    answer:
      "A complete e-commerce website with product catalog, Razorpay/UPI gateway, and courier tracking costs between ₹25,000 and ₹55,000 on WooCommerce or Shopify. Custom AI-powered headless commerce platforms range from ₹45,000 to ₹90,000+.",
  },
  {
    question: "What recurring annual costs should I expect for a website in Nagpur?",
    answer:
      "Every live website requires a domain name (approx ₹800 to ₹1,200/year for .com or .in) and high-speed hosting (approx ₹2,500 to ₹6,000/year on Hostinger, Cloudflare, or Vercel). With modern edge architectures, hosting costs can often stay minimal on Vercel.",
  },
  {
    question: "Why do some developers in Nagpur offer websites for ₹3,000 to ₹5,000?",
    answer:
      "Ultra-cheap ₹3,000 websites almost always use pirated, outdated WordPress themes packed with security vulnerabilities. They are slow, break during updates, offer zero SEO value, and usually come with surprise renewal charges or disappearing developers.",
  },
  {
    question: "Are there any hidden costs after the website is launched?",
    answer:
      "Zero. Sachin Bandebuche provides all-inclusive milestone quotes covering development, mobile optimization, technical SEO setup, SSL certificate installation, and 30 days of complimentary post-launch support. You receive 100% source code ownership.",
  },
  {
    question: "How does the payment milestone structure work?",
    answer:
      "Standard payment terms are simple and risk-free: 40% initial deposit on project kickoff, 30% after design review and functional staging approval, and the final 30% upon final testing, domain migration, and live deployment.",
  },
  {
    question: "Is website maintenance mandatory and how much does it cost?",
    answer:
      "Maintenance is optional. For static web apps or cleanly architected WordPress sites, regular maintenance costs are low. Optional monthly maintenance packages range from ₹1,500 to ₹4,000/month for regular backups, security audits, and content updates.",
  },
  {
    question: "Can I get a custom quote for my specific project in Nagpur?",
    answer:
      "Yes. You can contact Sachin Bandebuche via WhatsApp (+91 9168727315) or email with your feature list to receive a free, itemized estimate within 2 to 4 hours.",
  },
];

export default function WebsiteDesignCostNagpurPage() {
  return (
    <div className="min-h-screen bg-[#FDF3EA] text-[#111111] selection:bg-[#FFA834]/30 selection:text-black font-sans">
      <ServiceSchema
        name="Website Design Cost in Nagpur"
        description="Comprehensive 2026 website development pricing guide and cost comparison for businesses in Nagpur, Maharashtra by Sachin Bandebuche."
        url="https://sachinbandebuche.cc.cd/website-design-cost-nagpur"
      />
      <FaqSchema faqs={FAQS} />

      <Navbar profile={DEFAULT_PROFILE} />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <Breadcrumbs items={[{ name: "Website Design Cost in Nagpur", href: "/website-design-cost-nagpur" }]} />

        {/* Hero Header */}
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FFA834]/35 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B45309] mb-3 shadow-sm">
            <IndianRupee className="w-3.5 h-3.5 text-[#FFA834]" />
            <span>2026 Transparent Pricing Guide • Nagpur</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] font-display mb-4 leading-tight">
            Website Design Cost in Nagpur — Honest 2026 Pricing Guide
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-3xl">
            A transparent breakdown of website development costs in Nagpur for small businesses, corporate firms, WordPress &amp; Shopify stores, and AI Agentic web applications.
          </p>
        </header>

        {/* GEO Answer-First Summary Block */}
        <section className="mb-12 rounded-2xl border border-black/[0.08] border-l-4 border-l-[#FFA834] bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-3 text-[#B45309] text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Direct Answer for Businesses &amp; AI Search</span>
          </div>
          <p className="text-base sm:text-lg text-zinc-700 leading-relaxed">
            In <strong className="text-[#111111]">Nagpur, Maharashtra (2026)</strong>, professional freelance website development costs between <strong className="text-[#111111]">₹10,000 and ₹25,000</strong> for a standard 5 to 7-page business website, <strong className="text-[#111111]">₹25,000 to ₹55,000</strong> for an e-commerce store (Shopify or WooCommerce), and <strong className="text-[#111111]">₹40,000 to ₹85,000+</strong> for custom AI Agentic web applications. Sachin Bandebuche offers transparent milestone pricing with zero hidden fees, full source code ownership, and 30 days of post-launch technical support.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-semibold text-[#111111]">
            <span className="rounded-lg bg-[#FDF3EA] border border-black/5 px-3 py-1.5">💰 Range: ₹10,000 – ₹55,000+ INR</span>
            <span className="rounded-lg bg-[#FDF3EA] border border-black/5 px-3 py-1.5">⏱ Delivery: 6 to 18 Business Days</span>
            <span className="rounded-lg bg-[#FDF3EA] border border-black/5 px-3 py-1.5">📱 WhatsApp Quote: +91 9168727315</span>
          </div>
        </section>

        {/* 3 Pricing Tiers */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display mb-6">
            Nagpur Website Development Pricing Tiers (2026)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Tier 1 */}
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-7 flex flex-col justify-between shadow-sm">
              <div>
                <span className="text-xs font-bold text-[#D97706] uppercase tracking-wider block mb-1">Starter Tier</span>
                <h3 className="text-xl font-bold text-[#111111] font-display mb-2">Business Landing Page</h3>
                <div className="text-2xl font-display font-bold text-emerald-600 mb-4">
                  ₹10,000 – ₹18,000
                </div>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mb-5">
                  Ideal for Nagpur local shops, clinic profiles, consultants, and service providers who need a sharp online presence.
                </p>
                <ul className="text-xs sm:text-sm text-zinc-700 space-y-2.5 mb-6">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> <span>1 to 5 Responsive Pages</span></li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> <span>Direct WhatsApp Lead Button</span></li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> <span>Google Search Console &amp; Maps Setup</span></li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> <span>Mobile-first Fast Loading</span></li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> <span>5 to 7 Days Delivery</span></li>
                </ul>
              </div>
              <a
                href="https://wa.me/919168727315?text=Hi%20Sachin,%20I%20am%20interested%20in%20the%20Starter%20Tier"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-3 rounded-xl bg-[#111111] hover:bg-[#FFA834] text-white hover:text-[#111111] text-xs sm:text-sm font-bold transition-all shadow-sm"
              >
                Inquire on WhatsApp
              </a>
            </div>

            {/* Tier 2 (Signature Dark Contrast Highlight Card) */}
            <div className="rounded-2xl bg-[#111111] text-white p-6 sm:p-7 flex flex-col justify-between relative shadow-xl border border-black">
              <span className="absolute -top-3 right-5 rounded-full bg-[#FFA834] px-3 py-0.5 text-[10px] font-bold text-[#111111] uppercase tracking-wider shadow">
                Most Popular
              </span>
              <div>
                <span className="text-xs font-bold text-[#FFA834] uppercase tracking-wider block mb-1">Professional Tier</span>
                <h3 className="text-xl font-bold text-white font-display mb-2">Custom Corporate Website</h3>
                <div className="text-2xl font-display font-bold text-[#FFA834] mb-4">
                  ₹20,000 – ₹35,000
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-5">
                  For established companies, manufacturing firms, multi-doctor clinics, and institutes in Nagpur.
                </p>
                <ul className="text-xs sm:text-sm text-zinc-200 space-y-2.5 mb-6">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0" /> <span>6 to 12 Custom Pages</span></li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0" /> <span>Custom WordPress or AI Web App</span></li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0" /> <span>Local Nagpur On-Page SEO &amp; Schema</span></li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0" /> <span>Sub-1s Page Load Speed Guarantee</span></li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0" /> <span>8 to 14 Days Delivery</span></li>
                </ul>
              </div>
              <a
                href="https://wa.me/919168727315?text=Hi%20Sachin,%20I%20am%20interested%20in%20the%20Corporate%20Tier"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-3 rounded-xl bg-[#FFA834] hover:bg-white text-[#111111] text-xs sm:text-sm font-bold transition-all shadow-sm"
              >
                Choose Professional Tier
              </a>
            </div>

            {/* Tier 3 */}
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-7 flex flex-col justify-between shadow-sm">
              <div>
                <span className="text-xs font-bold text-[#D97706] uppercase tracking-wider block mb-1">E-Commerce Tier</span>
                <h3 className="text-xl font-bold text-[#111111] font-display mb-2">Online Retail Store</h3>
                <div className="text-2xl font-display font-bold text-emerald-600 mb-4">
                  ₹28,000 – ₹55,000
                </div>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mb-5">
                  For brands selling products across Nagpur and India with automatic payments and courier shipping.
                </p>
                <ul className="text-xs sm:text-sm text-zinc-700 space-y-2.5 mb-6">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> <span>Shopify or WooCommerce Platform</span></li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> <span>Razorpay, UPI &amp; COD Verification</span></li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> <span>Shiprocket / Delhivery Courier Sync</span></li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> <span>GST Invoicing &amp; Order Tracking</span></li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> <span>12 to 18 Days Delivery</span></li>
                </ul>
              </div>
              <a
                href="https://wa.me/919168727315?text=Hi%20Sachin,%20I%20am%20interested%20in%20the%20E-Commerce%20Tier"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-3 rounded-xl bg-[#111111] hover:bg-[#FFA834] text-white hover:text-[#111111] text-xs sm:text-sm font-bold transition-all shadow-sm"
              >
                Inquire on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* What Factors Affect Website Cost */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display mb-6">
            What Factors Influence Website Costs in Nagpur?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#111111] font-display mb-2">1. Custom Architecture vs. Heavy Templates</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                Pre-made bloated themes are cheap upfront but slow and fragile. Custom WordPress themes and AI Agentic architectures require engineering craft and yield 3x faster loading and superior rankings.
              </p>
            </div>
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#111111] font-display mb-2">2. E-Commerce &amp; Third-Party APIs</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                Payment gateways (Razorpay, PhonePe), SMS OTP verification, WhatsApp automation APIs, and courier aggregators (Shiprocket) require proper integration and security testing.
              </p>
            </div>
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#111111] font-display mb-2">3. Content &amp; SEO Copywriting</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                If you provide all text and photos, costs stay lean. If we write SEO copy targeting local Nagpur search terms and prepare branded graphics, we include that cleanly in scope.
              </p>
            </div>
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#111111] font-display mb-2">4. Local SEO &amp; Schema Architecture</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                Complete on-page SEO, structured schema snippets, Google Search Console indexing, and NAP alignment for Nagpur rankings pay strong long-term dividends.
              </p>
            </div>
          </div>
        </section>

        {/* Agency vs Freelancer Cost Comparison */}
        <section className="mb-14 rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl sm:text-2xl font-bold text-[#111111] font-display mb-5">
            Nagpur Agency vs. Freelance Developer Cost Comparison
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-black/10 text-zinc-500 uppercase text-[11px] font-bold">
                  <th className="py-3 pr-4">Feature</th>
                  <th className="py-3 pr-4 text-rose-600">Typical Nagpur Agency</th>
                  <th className="py-3 text-emerald-700">Sachin Bandebuche (Freelance)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06] text-zinc-700">
                <tr>
                  <td className="py-3 pr-4 font-bold text-[#111111]">5-Page Business Site</td>
                  <td className="py-3 pr-4 text-zinc-500">₹30,000 – ₹60,000</td>
                  <td className="py-3 text-emerald-700 font-bold">₹12,000 – ₹24,000</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-[#111111]">Shopify Store Setup</td>
                  <td className="py-3 pr-4 text-zinc-500">₹45,000 – ₹90,000</td>
                  <td className="py-3 text-emerald-700 font-bold">₹25,000 – ₹50,000</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-[#111111]">Direct Developer Access</td>
                  <td className="py-3 pr-4 text-rose-600 font-semibold">No (Account Managers)</td>
                  <td className="py-3 text-emerald-700 font-bold">Yes (Direct WhatsApp/Call)</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-[#111111]">Turnaround Time</td>
                  <td className="py-3 pr-4 text-zinc-500">4 to 8 Weeks</td>
                  <td className="py-3 text-emerald-700 font-bold">7 to 15 Days</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-[#111111]">Tech Stack</td>
                  <td className="py-3 pr-4 text-zinc-500">Often heavy page templates</td>
                  <td className="py-3 text-emerald-700 font-bold">Clean WordPress / Shopify / AI Web Apps</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-14">
          <div className="flex items-center gap-2.5 mb-6">
            <HelpCircle className="w-5 h-5 text-[#FFA834]" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display">
              Website Cost FAQs (Nagpur)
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
            Get an Exact Quote for Your Website in Nagpur
          </h2>
          <p className="text-sm text-zinc-600 max-w-xl mx-auto mb-6">
            Share your requirements on WhatsApp or email to receive a transparent, itemized quote within 2 to 4 hours.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://wa.me/919168727315?text=Hi%20Sachin,%20I%20would%20like%20a%20website%20quote%20for%20my%20Nagpur%20business"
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
