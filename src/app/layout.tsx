import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/context/ThemeContext";
import { ScrollToTop } from "@/components/ScrollToTop";
import { ContentProtectionGuard } from "@/components/ContentProtectionGuard";
import "./globals.css";

const syne = localFont({
  src: "./fonts/syne-latin.woff2",
  variable: "--font-display",
  weight: "400 800",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});

const satisfy = localFont({
  src: "./fonts/satisfy-latin.woff2",
  variable: "--font-signature",
  weight: "400",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FDF3EA",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://sachinbandebuche.cc.cd"),
  title: {
    default: "Sachin Bandebuche — Website Developer in Nagpur | WordPress & AI Agentic Developer",
    template: "%s | Sachin Bandebuche — Website Developer in Nagpur",
  },
  description:
    "Official portfolio of Sachin Bandebuche, WordPress Developer & AI Agentic Developer in Nagpur. Custom WordPress portals, AI agentic web apps & Shopify stores.",
  authors: [{ name: "Sachin Bandebuche", url: "https://sachinbandebuche.cc.cd" }],
  creator: "Sachin Bandebuche",
  publisher: "Sachin Bandebuche",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "https://sachinbandebuche.cc.cd",
  },
  openGraph: {
    title: "Sachin Bandebuche — WordPress & AI Agentic Developer in Nagpur",
    description:
      "Official website of Sachin Bandebuche, WordPress Developer & AI Agentic Developer in Nagpur. Specializing in WordPress portals, AI Agentic web apps, and Shopify e-commerce.",
    url: "https://sachinbandebuche.cc.cd",
    siteName: "Sachin Bandebuche — Website Developer Nagpur",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://sachinbandebuche.cc.cd/og-image.png",
        secureUrl: "https://sachinbandebuche.cc.cd/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Sachin Bandebuche — WordPress, Shopify & AI Agentic Developer in Nagpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sachin Bandebuche — WordPress & AI Agentic Developer in Nagpur",
    description:
      "WordPress Developer & AI Agentic Developer in Nagpur crafting custom WordPress portals, autonomous AI web apps & Shopify stores.",
    images: ["https://sachinbandebuche.cc.cd/og-image.png"],
    creator: "@sachin_bandebuche",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/logo.png",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Sachin Bandebuche",
  },
  verification: {
    google: "cyUQ597FiBEeXARoszsARbMQssRCTI2jHKWF5AfS6gY",
    ...(process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } }
      : {}),
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Comprehensive Schema.org Knowledge Graph (Person + ProfessionalService + WebSite)
  // Perfectly linked for Google Knowledge Graph & Entity Disambiguation for "Sachin Bandebuche" & "Website Developer in Nagpur"
  const entityKnowledgeGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://sachinbandebuche.cc.cd/#person",
        name: "Sachin Bandebuche",
        givenName: "Sachin",
        familyName: "Bandebuche",
        additionalName: "Bandebuche",
        jobTitle: "WordPress Developer & AI Agentic Developer",
        description:
          "Sachin Bandebuche is a WordPress Developer & AI Agentic Developer based in Nagpur, Maharashtra, India. Specialized in custom WordPress business portals, AI Agentic web applications, and Shopify e-commerce platforms.",
        url: "https://sachinbandebuche.cc.cd",
        image: "https://sachinbandebuche.cc.cd/logo.png",
        telephone: "+91 9168727315",
        email: "sachinbandebuche@gmail.com",
        sameAs: [
          "https://github.com/Bandebuche",
          "https://www.linkedin.com/in/sachin-bandebuche-47b1a8257",
          "https://wa.me/919168727315",
          "https://sbresume.lovable.app/",
          "https://instagram.com/sachin.bandebuche_",
          "https://youtube.com/@sachinbandebuche104",
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Nagpur",
          addressRegion: "Maharashtra",
          postalCode: "440001",
          addressCountry: "IN",
        },
        knowsAbout: [
          "Sachin Bandebuche",
          "Website Developer in Nagpur",
          "Shopify AI Developer",
          "AI Agentic Developer",
          "Web Development",
          "React",
          "WordPress",
          "Shopify",
          "E-Commerce Solutions",
          "Full-Stack Development",
          "Local SEO Nagpur",
        ],
        hasOccupation: {
          "@type": "Occupation",
          name: "Website Developer",
          occupationLocation: {
            "@type": "City",
            name: "Nagpur",
          },
        },
        mainEntityOfPage: "https://sachinbandebuche.cc.cd",
      },
      {
        "@type": ["ProfessionalService", "LocalBusiness"],
        "@id": "https://sachinbandebuche.cc.cd/#business",
        name: "Sachin Bandebuche — Website Developer in Nagpur",
        alternateName: [
          "WebTree Solutions Nagpur",
          "Sachin Bandebuche Web Developer",
          "Best Website Developer Nagpur",
        ],
        legalName: "Sachin Bandebuche",
        url: "https://sachinbandebuche.cc.cd",
        logo: "https://sachinbandebuche.cc.cd/logo.png",
        image: "https://sachinbandebuche.cc.cd/og-image.png",
        description:
          "Sachin Bandebuche provides Shopify AI & AI Agentic website development services in Nagpur, Maharashtra, India. Custom AI web applications, responsive WordPress portals, and Shopify online stores.",
        telephone: "+91 9168727315",
        email: "sachinbandebuche@gmail.com",
        priceRange: "₹₹ (INR)",
        currenciesAccepted: "INR, USD, EUR",
        paymentAccepted: "UPI, Bank Transfer, Card, PayPal",
        founder: {
          "@id": "https://sachinbandebuche.cc.cd/#person",
        },
        employee: {
          "@id": "https://sachinbandebuche.cc.cd/#person",
        },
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
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "20:00",
          },
        ],
        areaServed: [
          {
            "@type": "City",
            name: "Nagpur",
          },
          {
            "@type": "AdministrativeArea",
            name: "Maharashtra",
          },
          {
            "@type": "Country",
            name: "India",
          },
        ],
        sameAs: [
          "https://github.com/Bandebuche",
          "https://www.linkedin.com/in/sachin-bandebuche-47b1a8257",
          "https://wa.me/919168727315",
          "https://sbresume.lovable.app/",
          "https://instagram.com/sachin.bandebuche_",
          "https://youtube.com/@sachinbandebuche104",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Website Development Services in Nagpur",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "AI Agentic Web Development in Nagpur",
                description: "High-performance business websites and autonomous AI Agentic applications.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "WordPress Development in Nagpur",
                description: "Custom WordPress themes, Elementor setup, and WooCommerce stores.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Shopify E-Commerce Development in Nagpur",
                description: "High-converting Shopify online stores with Indian payment gateway integration.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "E-Commerce Website Development in Nagpur",
                description: "Full-stack e-commerce platforms with cart, inventory, and logistics integration.",
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://sachinbandebuche.cc.cd/#website",
        url: "https://sachinbandebuche.cc.cd",
        name: "Sachin Bandebuche — Website Developer in Nagpur",
        alternateName: "Sachin Bandebuche Portfolio & Web Development Services",
        description: "Official portfolio and web development services by Sachin Bandebuche in Nagpur, India.",
        publisher: {
          "@id": "https://sachinbandebuche.cc.cd/#business",
        },
        author: {
          "@id": "https://sachinbandebuche.cc.cd/#person",
        },
        creator: {
          "@id": "https://sachinbandebuche.cc.cd/#person",
        },
        about: {
          "@id": "https://sachinbandebuche.cc.cd/#person",
        },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <html lang="en-IN" className={`${syne.variable} ${dmSans.variable} ${satisfy.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="https://sachinbandebuche.cc.cd/llms.txt"
          title="LLM-readable site summary"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entityKnowledgeGraph) }}
        />
      </head>
      <body className="bg-white text-[#111111] font-sans antialiased selection:bg-[#FFA834]/30 selection:text-black transition-colors duration-200">
        <ThemeProvider>
          <ContentProtectionGuard>
            {children}
          </ContentProtectionGuard>
          <ScrollToTop />
        </ThemeProvider>
        <script
          src="https://api.ghostchat.dev/widget.js"
          data-site="clc2b15a01e4b2466d8ca78dc5"
          data-no-optimize="1"
          defer
        />
      </body>
    </html>
  );
}
