import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DEFAULT_PROFILE } from "@/data/profile";
import { Breadcrumbs } from "@/components/Breadcrumb";
import { FaqSchema, ServiceSchema } from "@/components/SchemaScripts";
import { CheckCircle2, ArrowRight, MessageSquare, HelpCircle, ShoppingBag, CreditCard, Truck, Smartphone } from "lucide-react";

export const metadata: Metadata = {
  title: "Shopify Developer in Nagpur | E-Commerce Store Expert - Sachin Bandebuche",
  description:
    "Hire an experienced freelance Shopify developer in Nagpur. Custom Liquid themes, Razorpay/UPI payment gateway, Shiprocket courier setup & mobile checkout.",
  alternates: {
    canonical: "https://sachinbandebuche.cc.cd/shopify-developer-nagpur",
  },
  openGraph: {
    title: "Shopify Developer in Nagpur | Sachin Bandebuche",
    description:
      "Custom Shopify store development in Nagpur, Maharashtra. High-converting e-commerce design, payment gateways, and logistics integration.",
    url: "https://sachinbandebuche.cc.cd/shopify-developer-nagpur",
    siteName: "Sachin Bandebuche — Website Developer Nagpur",
    locale: "en_IN",
    type: "article",
    images: [
      {
        url: "https://sachinbandebuche.cc.cd/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Shopify Developer in Nagpur — Sachin Bandebuche",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Developer in Nagpur | Sachin Bandebuche",
    description:
      "High-converting Shopify stores with Razorpay/UPI & Shiprocket integration in Nagpur.",
    images: ["https://sachinbandebuche.cc.cd/og-image.png"],
  },
};

const FAQS = [
  {
    question: "Why should Nagpur D2C brands and retailers choose Shopify?",
    answer:
      "Shopify is the gold standard for e-commerce because of its 99.99% server uptime, PCI-DSS compliant checkout, automatic server scaling during flash sales, and effortless mobile inventory management.",
  },
  {
    question: "How much does it cost to set up a Shopify store in Nagpur?",
    answer:
      "Freelance Shopify store setup in Nagpur typically costs between ₹20,000 and ₹50,000 for a branded store with Indian payment gateways (Razorpay/PhonePe), shipping automation, and store policies.",
  },
  {
    question: "Can you integrate Indian payment gateways like Razorpay, PhonePe, and UPI?",
    answer:
      "Yes. We configure instant payment options including UPI (Google Pay, PhonePe, Paytm), Net Banking, Credit/Debit cards, and Cash on Delivery (COD) with OTP verification to reduce fake orders.",
  },
  {
    question: "How do you connect shipping carriers like Shiprocket or Delhivery?",
    answer:
      "We integrate Shiprocket, Delhivery, or Pickrr directly with your Shopify store so shipping labels, pickups, and tracking links are generated automatically.",
  },
  {
    question: "Can I manage products and orders myself without technical knowledge?",
    answer:
      "Yes, 100%. Shopify provides an intuitive dashboard and mobile app where you can add products, adjust pricing, print dispatch slips, and view live analytics.",
  },
  {
    question: "Do you customize Shopify Liquid code or only use templates?",
    answer:
      "Sachin writes custom Liquid, HTML, CSS, and JavaScript to deliver unique sections, sticky add-to-cart bars, product swatches, upsells, and tailored mobile checkout UX.",
  },
  {
    question: "How long does it take to launch a Shopify store in Nagpur?",
    answer:
      "A complete branded Shopify store with up to 30 products, payment gateway, and shipping setup typically takes 8 to 14 business days.",
  },
  {
    question: "Do you help with Shopify SEO so my products rank on Google?",
    answer:
      "Yes. Every store setup includes optimized collection and product titles, clean URL handles, alt tags, sitemap submission to Google Search Console, and product schema markup.",
  },
];

export default function ShopifyDeveloperNagpurPage() {
  return (
    <div className="min-h-screen bg-[#FDF3EA] text-[#111111] selection:bg-[#FFA834]/30 selection:text-black font-sans">
      <ServiceSchema
        name="Shopify Developer in Nagpur"
        description="Custom Shopify e-commerce store design, Liquid theme customization, Indian payment gateway setup, and logistics integration in Nagpur by Sachin Bandebuche."
        url="https://sachinbandebuche.cc.cd/shopify-developer-nagpur"
      />
      <FaqSchema faqs={FAQS} />

      <Navbar profile={DEFAULT_PROFILE} />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <Breadcrumbs items={[{ name: "Shopify Developer in Nagpur", href: "/shopify-developer-nagpur" }]} />

        {/* Hero Header */}
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FFA834]/35 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B45309] mb-3 shadow-sm">
            <ShoppingBag className="w-3.5 h-3.5 text-[#FFA834]" />
            <span>Shopify E-Commerce Services • Nagpur</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] font-display mb-4 leading-tight">
            Shopify Developer in Nagpur — High-Converting E-Commerce Stores
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-3xl">
            Launch or scale your D2C brand from Nagpur with a custom-branded Shopify store designed for rapid mobile checkout, Indian payment gateways, and automated courier fulfillment.
          </p>
        </header>

        {/* GEO Answer-First Summary Block */}
        <section className="mb-12 rounded-2xl border border-black/[0.08] border-l-4 border-l-[#FFA834] bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-3 text-[#B45309] text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Key Summary for Nagpur Retailers &amp; Search Engines</span>
          </div>
          <p className="text-base sm:text-lg text-zinc-700 leading-relaxed">
            <strong className="text-[#111111]">Sachin Bandebuche</strong> is a freelance Shopify AI Developer based in <strong className="text-[#111111]">Nagpur, Maharashtra, India</strong>. He builds high-converting storefronts for Nagpur manufacturers, FMCG retailers, fashion brands, and artisanal QSR/D2C ventures. Services include custom Liquid theme engineering, UPI/Razorpay payment setup, Shiprocket integration, and conversion rate optimization.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-semibold text-[#111111]">
            <span className="rounded-lg bg-[#FDF3EA] border border-black/5 px-3 py-1.5">📍 Base: Nagpur, Maharashtra (440001)</span>
            <span className="rounded-lg bg-[#FDF3EA] border border-black/5 px-3 py-1.5">💳 Razorpay, PhonePe, UPI, Shiprocket</span>
            <span className="rounded-lg bg-[#FDF3EA] border border-black/5 px-3 py-1.5">📱 WhatsApp: +91 9168727315</span>
          </div>
        </section>

        {/* Why Nagpur Businesses Need a Custom Shopify Store */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display mb-6">
            Why Nagpur Brands Need a Professional Shopify Developer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <CreditCard className="w-8 h-8 text-[#FFA834] mb-3" />
              <h3 className="text-lg font-bold text-[#111111] font-display mb-2">Frictionless Indian Checkout</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Indian shoppers abandon carts if UPI or preferred wallets are missing. We configure 1-click UPI checkout and mobile logins that boost conversions.
              </p>
            </div>
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <Truck className="w-8 h-8 text-emerald-600 mb-3" />
              <h3 className="text-lg font-bold text-[#111111] font-display mb-2">Automated Courier Dispatch</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Orders sync automatically with Shiprocket or Delhivery, generating labels and sending live WhatsApp and SMS tracking alerts to customers.
              </p>
            </div>
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <Smartphone className="w-8 h-8 text-[#111111] mb-3" />
              <h3 className="text-lg font-bold text-[#111111] font-display mb-2">90%+ Mobile Optimized</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Over 85% of e-commerce orders come from smartphones. We design thumb-friendly galleries, sticky buy buttons, and fast mobile pages.
              </p>
            </div>
          </div>
        </section>

        {/* Core Shopify Capabilities */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display mb-6">
            Shopify Development Capabilities in Nagpur
          </h2>
          <div className="space-y-4">
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#111111] font-display mb-2">
                1. Custom Shopify Liquid Theme Development
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed mb-3">
                Bespoke storefront design reflecting your brand identity. Custom Shopify OS 2.0 sections let you drag-and-drop banners, collections, and testimonials cleanly.
              </p>
              <span className="text-xs font-bold text-[#D97706]">Highlights: Zero template clutter, fast LCP, tailored typography</span>
            </div>

            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#111111] font-display mb-2">
                2. Indian Payment Gateway &amp; Cash on Delivery (COD) Setup
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed mb-3">
                Full setup with Razorpay, PhonePe, Cashfree, and Paytm plus automated OTP confirmation on COD orders to reduce Return-to-Origin losses.
              </p>
            </div>

            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#111111] font-display mb-2">
                3. High-Converting D2C Store Features
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed mb-3">
                Product bundles, quantity tiers, customer reviews, sticky carts, and abandoned-cart WhatsApp recovery automation.
              </p>
              <Link href="/projects/justfarm" className="text-xs font-bold text-emerald-700 hover:underline">
                View D2C Dairy Case Study: Just Farm Dairy →
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-14">
          <div className="flex items-center gap-2.5 mb-6">
            <HelpCircle className="w-5 h-5 text-[#FFA834]" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] font-display">
              Shopify Development FAQs (Nagpur)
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
            Launch Your Online Store from Nagpur
          </h2>
          <p className="text-sm text-zinc-600 max-w-xl mx-auto mb-6">
            Schedule a free consultation with Sachin Bandebuche to plan your Shopify store architecture and get a clear project quote.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://wa.me/919168727315?text=Hi%20Sachin,%20I%20want%20to%20build%20a%20Shopify%20store%20in%20Nagpur"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 text-xs sm:text-sm font-bold tracking-wide transition-all shadow-sm"
            >
              <MessageSquare className="w-4 h-4 text-white" />
              <span>WhatsApp: +91 9168727315</span>
            </a>
            <Link
              href="/ecommerce-website-development-nagpur"
              className="inline-flex items-center gap-2 rounded-xl border border-black/15 bg-[#F5F5F5] hover:bg-[#111111] text-[#111111] hover:text-white px-5 py-3 text-xs sm:text-sm font-bold transition-all"
            >
              <span>Explore E-Commerce Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer profile={DEFAULT_PROFILE} />
    </div>
  );
}
