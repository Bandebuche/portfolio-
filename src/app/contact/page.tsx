import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DEFAULT_PROFILE } from "@/data/profile";
import { Breadcrumbs } from "@/components/Breadcrumb";
import { StartProjectCard } from "@/components/StartProjectCard";
import { MapPin, Mail, Phone, MessageSquare, Clock, Sparkles, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Sachin Bandebuche | Website Developer in Nagpur, Maharashtra",
  description:
    "Get in touch with freelance website developer Sachin Bandebuche in Nagpur. WhatsApp +91 9168727315 or email sachinbandebuche@gmail.com for free project quotes.",
  alternates: {
    canonical: "https://sachinbandebuche.cc.cd/contact",
  },
  openGraph: {
    title: "Contact Website Developer Sachin Bandebuche — Nagpur",
    description:
      "Direct contact details, WhatsApp inquiry, and office location in Nagpur, Maharashtra. Request a free quote for website development.",
    url: "https://sachinbandebuche.cc.cd/contact",
    siteName: "Sachin Bandebuche — Website Developer Nagpur",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://sachinbandebuche.cc.cd/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Contact Sachin Bandebuche — Website Developer in Nagpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Website Developer Sachin Bandebuche — Nagpur",
    description:
      "WhatsApp +91 9168727315 or email sachinbandebuche@gmail.com for WordPress, Shopify & AI Agentic website quotes.",
    images: ["https://sachinbandebuche.cc.cd/og-image.png"],
  },
};

export default function ContactPage() {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Sachin Bandebuche - Website Developer in Nagpur",
    url: "https://sachinbandebuche.cc.cd/contact",
    mainEntity: {
      "@type": "LocalBusiness",
      name: "Sachin Bandebuche - Website Developer in Nagpur",
      telephone: "+91 9168727315",
      email: "sachinbandebuche@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Nagpur",
        addressRegion: "Maharashtra",
        postalCode: "440001",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 21.1458,
        longitude: 79.0882,
      },
    },
  };

  return (
    <div className="min-h-screen bg-[#FDF3EA] text-[#111111] selection:bg-[#FFA834]/30 selection:text-black font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />

      <Navbar profile={DEFAULT_PROFILE} />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />

        {/* Header */}
        <header className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FFA834]/35 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B45309] mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#FFA834]" />
            <span>Direct Inquiry &amp; Quote</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] font-display mb-4 leading-tight">
            Contact Sachin Bandebuche — Website Developer in Nagpur
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
            Have an upcoming project, WordPress rebuild, Shopify store, or AI Agentic app? Get in touch directly via WhatsApp, phone, or email. Responses within 2 to 4 hours.
          </p>
        </header>

        {/* Active Direct Inquiry Form Card */}
        <section className="mb-12">
          <StartProjectCard sourcePage="Contact Page (/contact)" />
        </section>

        {/* NAP & Quick Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Card 1: Direct Contact Methods */}
          <div className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <h2 className="text-xl font-bold text-[#111111] font-display mb-6">
                Direct Contact Channels (NAP Details)
              </h2>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-zinc-500 block mb-0.5">WhatsApp (Instant Response):</span>
                    <a
                      href="https://wa.me/919168727315?text=Hi%20Sachin,%20I%20want%20to%20discuss%20a%20website%20project%20in%20Nagpur"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-allow-copy="true"
                      className="text-base font-bold text-emerald-700 hover:underline"
                    >
                      +91 9168727315
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#FDF3EA] text-[#D97706] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-zinc-500 block mb-0.5">Phone Call:</span>
                    <a
                      href="tel:+919168727315"
                      className="text-base font-bold text-[#111111] hover:text-[#FFA834] underline"
                    >
                      +91 9168727315
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#FDF3EA] text-[#D97706] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-zinc-500 block mb-0.5">Email Address:</span>
                    <a
                      href="mailto:sachinbandebuche@gmail.com"
                      className="text-base font-bold text-[#111111] hover:text-[#FFA834] underline break-all"
                    >
                      sachinbandebuche@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#F5F5F5] text-[#111111] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-zinc-500 block mb-0.5">Location &amp; Office:</span>
                    <p className="text-sm font-semibold text-[#111111]">
                      Nagpur, Maharashtra, India — PIN 440001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#F5F5F5] text-[#111111] shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-zinc-500 block mb-0.5">Working Hours:</span>
                    <p className="text-sm font-semibold text-[#111111]">
                      Monday to Saturday: 9:00 AM – 8:00 PM IST
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-black/10 mt-6">
              <a
                href="https://wa.me/919168727315?text=Hi%20Sachin,%20I%20want%20to%20discuss%20a%20website%20project%20in%20Nagpur"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 text-xs sm:text-sm font-bold tracking-wide transition-all shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-white" />
                <span>Start Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Card 2: Consultation & Meeting Info */}
          <div className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <h2 className="text-xl font-bold text-[#111111] font-display mb-4">
                In-Person &amp; Virtual Meetings
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                Prefer an in-person meeting in Nagpur? Sachin is available for on-site visits and consultations across Nagpur&apos;s prime commercial centers:
              </p>

              <div className="space-y-2.5 text-xs sm:text-sm text-[#111111] mb-6 font-medium">
                <div className="p-3 rounded-xl bg-[#F5F5F5] border border-black/[0.06] flex items-center gap-2.5">
                  <span className="text-emerald-600 font-bold">✓</span> Sadar, Civil Lines &amp; Dharampeth
                </div>
                <div className="p-3 rounded-xl bg-[#F5F5F5] border border-black/[0.06] flex items-center gap-2.5">
                  <span className="text-emerald-600 font-bold">✓</span> Ramdaspeth, Sitabuldi &amp; Wardha Road
                </div>
                <div className="p-3 rounded-xl bg-[#F5F5F5] border border-black/[0.06] flex items-center gap-2.5">
                  <span className="text-emerald-600 font-bold">✓</span> Pratap Nagar, Khamla &amp; Trimurti Nagar
                </div>
                <div className="p-3 rounded-xl bg-[#F5F5F5] border border-black/[0.06] flex items-center gap-2.5">
                  <span className="text-emerald-600 font-bold">✓</span> Hingna MIDC, Gandhibagh &amp; Itwari
                </div>
                <div className="p-3 rounded-xl bg-[#F5F5F5] border border-black/[0.06] flex items-center gap-2.5">
                  <span className="text-emerald-600 font-bold">✓</span> Virtual Meetings via Google Meet / Zoom worldwide
                </div>
              </div>

              <h3 className="text-sm font-bold text-[#111111] font-display mb-2">
                What to Include in Your Inquiry:
              </h3>
              <ul className="text-xs sm:text-sm text-zinc-600 space-y-1.5 leading-relaxed">
                <li>• Your business or venture name and location</li>
                <li>• Type of website needed (WordPress, Shopify, AI Web App)</li>
                <li>• Approximate number of pages and target deadline</li>
                <li>• Reference websites you like (if any)</li>
              </ul>
            </div>

            <div className="pt-6 border-t border-black/10 mt-6">
              <Link
                href="/website-design-cost-nagpur"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#111111] hover:bg-[#FFA834] text-white hover:text-[#111111] px-5 py-3 text-xs sm:text-sm font-bold transition-all"
              >
                <span>Review 2026 Nagpur Pricing Guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer profile={DEFAULT_PROFILE} />
    </div>
  );
}
