export interface WorkExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  highlights: string[];
}

export const WORK_EXPERIENCE: WorkExperienceItem[] = [
  {
    id: "digital-azadi",
    role: "Web Developer & SaaS Developer",
    company: "Digital Azadi Private Limited LLC",
    period: "December 2025 – Present",
    current: true,
    highlights: [
      "Architect, develop, and maintain scalable web-based SaaS products and core application features using modern web technologies.",
      "Build responsive front-end interfaces and integrate them seamlessly with backend APIs to support end-to-end product workflows.",
      "Collaborate on new feature rollouts, bug resolution, and ongoing performance optimization across the platform.",
    ],
  },
  {
    id: "delaware-kpo",
    role: "WordPress Developer",
    company: "Delaware KPO IT, LLC",
    period: "May 2025 – December 2025",
    current: false,
    highlights: [
      "Developed custom WordPress and WooCommerce websites integrated with complete payment gateway solutions.",
      "Created responsive landing pages and interactive dashboards using React.js, Custom Post Types (CPTs), and Advanced Custom Fields (ACF).",
      "Improved website loading speeds, technical and on-page SEO rankings, and cross-device responsiveness while handling ongoing site maintenance.",
      "Designed cohesive visual branding graphics for web and social media channels using Canva.",
    ],
  },
  {
    id: "minimum-code-culture",
    role: "WordPress & Shopify Developer",
    company: "Minimum Code Culture",
    period: "January 2024 – April 2025",
    current: false,
    highlights: [
      "Built, customized, and maintained client websites and e-commerce storefronts across WordPress and Shopify platforms.",
      "Integrated WooCommerce, payment gateways, and third-party shipping APIs to streamline order processing and checkout flows.",
      "Enhanced site performance metrics and responsive UI layouts to elevate overall user experience and conversion readiness.",
    ],
  },
  {
    id: "picker-online",
    role: "WordPress Developer",
    company: "Picker Online Company",
    period: "December 2022 – January 2024",
    current: false,
    highlights: [
      "Developed responsive WordPress business and e-commerce websites tailored to client specifications and revision cycles.",
      "Customized WordPress themes, extended site functionality with plugins, and integrated WooCommerce payment and shipping modules.",
      "Optimized page load speeds and core site performance across desktop and mobile viewports.",
    ],
  },
];
