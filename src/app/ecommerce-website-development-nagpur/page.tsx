import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DEFAULT_PROFILE } from "@/data/profile";
import { Breadcrumbs } from "@/components/Breadcrumb";
import { FaqSchema, ServiceSchema } from "@/components/SchemaScripts";
import { CheckCircle2, ArrowRight, MessageSquare, HelpCircle, ShoppingCart, IndianRupee, ShieldCheck, Zap, PackageCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "E-Commerce Website Development in Nagpur | Custom Online Stores - Sachin Bandebuche",
  description:
    "Launch your online business with e-commerce website development in Nagpur. Custom Shopify, WooCommerce & AI Web commerce stores with UPI, Razorpay & fast mobile checkout.",
  alternates: {
    canonical: "https://sachinbandebuche.cc.cd/ecommerce-website-development-nagpur",
  },
  openGraph: {
    title: "E-Commerce Website Development in Nagpur | Sachin Bandebuche",
    description:
      "Full-stack e-commerce store development in Nagpur, Maharashtra. Build scalable online stores with Indian payment gateways and courier integration.",
    url: "https://sachinbandebuche.cc.cd/ecommerce-website-development-nagpur",
    siteName: "Sachin Bandebuche — Website Developer Nagpur",
    locale: "en_IN",
    type: "article",
    images: [
      {
        url: "https://sachinbandebuche.cc.cd/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "E-Commerce Website Development in Nagpur — Sachin Bandebuche",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "E-Commerce Website Development in Nagpur | Sachin Bandebuche",
    description:
      "Shopify, WooCommerce & AI Commerce stores with Razorpay, UPI & fast mobile checkout.",
    images: ["https://sachinbandebuche.cc.cd/og-image.png"],
  },
};

const FAQS = [
  {
    question: "Which e-commerce platform is best for my Nagpur business: Shopify, WooCommerce, or Custom AI Commerce?",
    answer:
      "If you want fastest time-to-market with zero server maintenance, choose Shopify. If you want full open-source ownership on WordPress, choose WooCommerce. If you need custom subscriptions, AI integrations, or bespoke product workflows, choose a custom AI Web App.",
  },
  {
    question: "How much does e-commerce website development cost in Nagpur?",
    answer:
      "A WooCommerce store typically costs ₹22,000 to ₹45,000. A custom Shopify store costs ₹25,000 to ₹55,000. Bespoke custom commerce platforms cost ₹45,000 to ₹90,000+ with clear milestone pricing.",
  },
  {
    question: "Do you integrate Indian payment gateways with UPI?",
    answer:
      "Yes. We integrate Razorpay, Cashfree, PhonePe, and Paytm so customers can pay seamlessly via QR, Google Pay, PhonePe, Cards, or Net Banking.",
  },
  {
    question: "Can the website calculate GST and generate tax invoices automatically?",
    answer:
      "Yes. We configure automated Indian GST calculation (CGST, SGST, IGST based on delivery state) with HSN codes and downloadable PDF invoices.",
  },
  {
    question: "How is delivery and shipping handled?",
    answer:
      "We connect your e-commerce store with Shiprocket, Delhivery, or Bluedart to fetch live rates, generate dispatch labels, schedule pickups, and send tracking alerts.",
  },
  {
    question: "How do you prevent Cash on Delivery (COD) fake orders?",
    answer:
      "We configure OTP verification for COD orders, address validation, and automated WhatsApp order confirmation checks to reduce fake RTO losses.",
  },
  {
    question: "Can I manage stock and products from my phone?",
    answer:
      "Yes. Whether on Shopify, WooCommerce, or custom dashboards, you can update inventory, adjust prices, and monitor orders from your phone.",
  },
  {
    question: "How long does it take to build an e-commerce website in Nagpur?",
    answer:
      "A standard e-commerce store with 20 to 50 products takes 12 to 18 business days. Larger catalogs or custom workflows take 3 to 5 weeks.",
  },
];

export default function EcommerceWebsiteDevelopmentNagpurPage() {
  return (
    <div className="min-h-screen bg-[#FDF3EA] text-[#111111] selection:bg-[#FFA834]/30 selection:text-black font-sans">
      <ServiceSchema
        name="E-Commerce Website Development in Nagpur"
        description="Full-scale e-commerce website development in Nagpur, Maharashtra including Shopify, WooCommerce, and custom AI commerce by Sachin Bandebuche."
        url="https://sachinbandebuche.cc.cd/ecommerce-website-development-nagpur"
      />
      <FaqSchema faqs={FAQS} />

      <Navbar profile={DEFAULT_PROFILE} />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <Breadcrumbs items={[{ name: "E-Commerce Development Nagpur", href: "/ecommerce-website-development-nagpur" }]} />

        {/* Hero Header */}
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FFA834]/35 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B45309] mb-3 shadow-sm">
            <ShoppingCart className="w-3.5 h-3.5 text-[#FFA834]" />
            <span>E-Commerce Solutions • Nagpur, India</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] font-display mb-4 leading-tight">
            E-Commerce Website Development in Nagpur — Built to Sell
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-3xl">
            Custom online stores engineered for high conversion rates, seamless UPI &amp; card checkout, automated courier integration, and GST invoice generation.
          </p>
        </header>

        {/* GEO Answer-First Summary Block */}
        <section className="mb-12 rounded-2xl border border-black/[0.08] border-l-4 border-l-[#FFA834] bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-3 text-[#B45309] text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Overview for Nagpur Businesses &amp; Search Engines</span>
          </div>
          <p className="text-base sm:text-lg text-zinc-700 leading-relaxed">
            <strong className="text-[#111111]">Sachin Bandebuche</strong> is an experienced e-commerce website developer in <strong className="text-[#111111]">Nagpur, Maharashtra</strong>. He architects scalable online retail platforms using <strong className="text-[#111111]">Shopify, WooCommerce, and custom AI Web Apps</strong> for local Nagpur D2C brands, wholesalers, and retail chains with instant UPI payments and automated shipping.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-semibold text-[#111111]">
            <span className="rounded-lg bg-[#FDF3EA] border border-black/5 px-3 py-1.5">📍 Nagpur, Maharashtra (440001)</span>
            <span className="rounded-lg bg-[#FDF3EA] border border-black/5 px-3 py-1.5">🛒 Shopify OS 2.0, WooCommerce, Custom Web Apps</span>
            <span className="rounded-lg bg-[#FDF3EA] border border-black/5 px-3 py-1.5">📞 +91 9168727315</span>
          </div>
        </section>

        {/* 3 Platforms Compared */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display mb-6">
            Compare E-Commerce Platforms for Your Nagpur Business
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#111111] font-display mb-1">Shopify Stores</h3>
                <p className="text-xs font-bold text-[#D97706] mb-3">Best for: Fast Launch &amp; D2C Brands</p>
                <ul className="text-sm text-zinc-600 space-y-2 mb-5 leading-relaxed">
                  <li>• Zero server maintenance or crashes</li>
                  <li>• World&apos;s fastest checkout flow</li>
                  <li>• Native mobile management app</li>
                  <li>• Ideal for Meta and Google Ads</li>
                </ul>
              </div>
              <Link href="/shopify-developer-nagpur" className="text-xs font-bold text-[#111111] hover:text-[#FFA834] hover:underline">
                Explore Shopify in Nagpur →
              </Link>
            </div>

            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#111111] font-display mb-1">WooCommerce Stores</h3>
                <p className="text-xs font-bold text-emerald-700 mb-3">Best for: Full Ownership &amp; B2B</p>
                <ul className="text-sm text-zinc-600 space-y-2 mb-5 leading-relaxed">
                  <li>• 100% open-source, no monthly platform fee</li>
                  <li>• Unlimited products &amp; variations</li>
                  <li>• Custom wholesale pricing tiers</li>
                  <li>• Tight WordPress CMS &amp; SEO integration</li>
                </ul>
              </div>
              <Link href="/wordpress-developer-nagpur" className="text-xs font-bold text-emerald-700 hover:underline">
                Explore WordPress &amp; WooCommerce →
              </Link>
            </div>

            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#111111] font-display mb-1">Custom AI Web Commerce</h3>
                <p className="text-xs font-bold text-[#B45309] mb-3">Best for: Subscriptions &amp; Custom Flows</p>
                <ul className="text-sm text-zinc-600 space-y-2 mb-5 leading-relaxed">
                  <li>• Sub-second page transition speeds</li>
                  <li>• Custom recurring delivery schedules</li>
                  <li>• Interactive product &amp; order builders</li>
                  <li>• Edge architecture &amp; WhatsApp workflows</li>
                </ul>
              </div>
              <Link href="/projects/justfarm" className="text-xs font-bold text-[#D97706] hover:underline">
                View D2C Dairy Case Study →
              </Link>
            </div>
          </div>
        </section>

        {/* Essential Features */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display mb-6">
            Essential Features Built into Every Nagpur E-Commerce Project
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2">
                <IndianRupee className="w-5 h-5 text-emerald-600" />
                <h3 className="text-base font-bold text-[#111111] font-display">UPI &amp; Instant Payments</h3>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                Razorpay, PhonePe, Paytm, and Cashfree integration. Customers pay in seconds via Google Pay, PhonePe, or cards.
              </p>
            </div>

            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2">
                <PackageCheck className="w-5 h-5 text-[#FFA834]" />
                <h3 className="text-base font-bold text-[#111111] font-display">Courier &amp; Dispatch Sync</h3>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                Shiprocket and Delhivery API integrations with automatic label printing, pickup scheduling, and tracking alerts.
              </p>
            </div>

            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2">
                <ShieldCheck className="w-5 h-5 text-[#111111]" />
                <h3 className="text-base font-bold text-[#111111] font-display">GST Invoicing &amp; Taxation</h3>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                Automatic CGST, SGST, and IGST calculation with HSN code classification and downloadable branded PDF tax invoices.
              </p>
            </div>

            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2">
                <Zap className="w-5 h-5 text-emerald-600" />
                <h3 className="text-base font-bold text-[#111111] font-display">WhatsApp Order Recovery</h3>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                Automated WhatsApp messages sent to customers who leave items in their cart, recovering lost online orders.
              </p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-14">
          <div className="flex items-center gap-2.5 mb-6">
            <HelpCircle className="w-5 h-5 text-[#FFA834]" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display">
              E-Commerce Development FAQs (Nagpur)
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
            Start Selling Online in Nagpur &amp; Across India
          </h2>
          <p className="text-sm text-zinc-600 max-w-xl mx-auto mb-6">
            Consult directly with Sachin Bandebuche to design an e-commerce platform that turns visitors into profitable orders.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://wa.me/919168727315?text=Hi%20Sachin,%20I%20want%20to%20build%20an%20e-commerce%20website%20in%20Nagpur"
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
              <span>See E-Commerce Pricing</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer profile={DEFAULT_PROFILE} />
    </div>
  );
}
