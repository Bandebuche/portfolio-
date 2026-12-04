import { Project } from "@/types/portfolio";

export const DEFAULT_PROJECTS: Project[] = [
  // ==========================================================
  // 1. WORDPRESS WEBSITES (Priority #1 — Digital Azadi & Core WP)
  // ==========================================================
  {
    id: "site-6",
    name: "Digital Azadi",
    title: "Digital Azadi LMS",
    url: "https://www.digitalazadi.com/",
    description: "Flagship educational portal & custom WordPress learning management system for 50k+ active students.",
    category: "WordPress",
    status: "Live",
    featured: true,
    tags: ["WordPress", "Custom LMS", "PHP", "SEO"],
    customThumb: "https://ugc.production.linktr.ee/910cb81c-594c-4f35-81e1-f81d79b9f4dc_linktree-cropped-4734D95C-CC91-4D62-BD30-76B17D28C4EB.jpeg?io=true&size=thumbnail-stack_v1_0",
    clicks: 1420
  },
  {
    id: "site-17",
    name: "Abbydraw Design Studio",
    title: "Abbydraw Design Studio",
    url: "https://abbydrawdesigns.com/",
    description: "Creative design studio showcase featuring 3D product renders and bespoke WordPress theme architecture.",
    category: "WordPress",
    status: "Live",
    featured: true,
    tags: ["WordPress", "Custom Theme", "Branding"],
    clicks: 1610
  },
  {
    id: "site-21",
    name: "Examplad Media",
    title: "Examplad Media PR",
    url: "https://exampladmedia.com/",
    description: "Strategic PR & digital communications agency platform engineered for organic SEO ranking and conversions.",
    category: "WordPress",
    status: "Live",
    featured: true,
    tags: ["WordPress", "Digital PR", "SEO Architecture"],
    clicks: 1390
  },
  {
    id: "site-20",
    name: "Medilife Online Pharmacy",
    title: "Medilife Pharmacy WooCommerce",
    url: "https://medilifeonline.shop/",
    description: "Full-scale e-pharmacy platform powered by WordPress & WooCommerce with prescription management & automated checkout.",
    category: "WordPress",
    status: "Live",
    featured: true,
    tags: ["WordPress", "WooCommerce", "Payment Gateway", "eCommerce"],
    clicks: 1490
  },
  {
    id: "site-18",
    name: "Minimum Code Culture",
    title: "Minimum Code Culture",
    url: "https://minimumcodeculture.com/",
    description: "Digital engineering agency website delivering custom WordPress architectures, scalable web platforms, and brand systems.",
    category: "WordPress",
    status: "Live",
    featured: true,
    tags: ["WordPress", "Digital Agency", "Custom Theme", "SEO"],
    clicks: 1270
  },
  {
    id: "site-23",
    name: "Digitilize Construction",
    title: "Digitilize Infrastructure SaaS",
    url: "https://digitilizeconstruction.com/",
    description: "Digital engineering solutions, infrastructure management & enterprise construction WordPress portal.",
    category: "WordPress",
    status: "Live",
    featured: true,
    tags: ["WordPress", "Enterprise Portal", "Construction", "SEO"],
    clicks: 1220
  },
  {
    id: "site-24",
    name: "Dan Marold Brand",
    title: "Dan Marold Leadership Platform",
    url: "https://danielrmarold.com/",
    description: "Executive leadership, brand consulting, and wellness entrepreneurship WordPress platform.",
    category: "WordPress",
    status: "Live",
    featured: true,
    tags: ["WordPress", "Executive Brand", "Consulting"],
    clicks: 1580
  },
  {
    id: "site-kyotologic",
    name: "Kyoto Logic",
    title: "Kyoto Logic — Software Studio",
    url: "https://kyotologic.com/",
    description: "Software development studio building custom websites, web apps, business software, and AI-driven digital products with clear timelines.",
    category: "WordPress",
    status: "Live",
    featured: true,
    tags: ["WordPress", "Software Studio", "Custom Web", "SEO"],
    clicks: 1510
  },
  {
    id: "site-udaaous",
    name: "Udaanous",
    title: "Udaanous Social Welfare Portal",
    url: "https://udaaous.vercel.app/",
    description: "Charitable social welfare & NGO initiative website supporting senior citizens, expecting mothers, children with disabilities, and vulnerable communities.",
    category: "WordPress",
    status: "Live",
    featured: true,
    tags: ["WordPress", "Social Welfare", "NGO Portal", "CSR"],
    clicks: 1460
  },

  // ==========================================================
  // 2. CHAKRAVYUH ECOSYSTEM (Priority #2)
  // ==========================================================
  {
    id: "site-7",
    name: "Chakravyuh SaaS",
    title: "Chakravyuh SaaS",
    url: "https://chakravyuh.ai",
    description: "AI-powered enterprise business automation engine & intelligent CRM workflow suite.",
    category: "Chakravyuh",
    status: "Live",
    featured: true,
    tags: ["Chakravyuh", "AI Agents", "FastAPI", "CRM Automation"],
    customThumb: "https://ugc.production.linktr.ee/f1b79355-0097-4504-b87d-1215db04791d_linktree-cropped-64344C8C-F4A1-447E-B3CD-BD614AD2E51C.jpeg?io=true&size=thumbnail-stack_v1_0",
    clicks: 1850
  },

  // ==========================================================
  // 3. SHOPIFY & D2C E-COMMERCE STORES (Priority #3)
  // ==========================================================
  {
    id: "site-8",
    name: "Hydra Audio Demo Store",
    title: "Hydra Audio Store",
    url: "https://www.hydraaudio.in",
    description: "High-conversion headless Shopify storefront with custom Liquid architecture and Stripe checkout.",
    category: "Shopify",
    status: "Live",
    featured: true,
    tags: ["Shopify", "Liquid", "Stripe", "Headless"],
    customThumb: "https://ugc.production.linktr.ee/0abf8b8b-75a3-49e9-a60e-2cba1764095d_IMG-6281.jpeg?io=true&size=thumbnail-stack_v1_0",
    clicks: 1120
  },
  {
    id: "site-fruffles",
    name: "Fruffles Thickshakes & Desserts",
    title: "Fruffles Thickshakes & Desserts",
    url: "https://fruffles.cc.cd/",
    description: "Nagpur's premium thickshakes & artisanal desserts digital ordering platform, interactive QSR menu, and live kitchen dispatch engine.",
    category: "Shopify",
    status: "Live",
    featured: true,
    tags: ["E-Commerce", "QSR Platform", "Digital Menu", "Online Ordering"],
    customThumb: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1200&h=630&q=85",
    clicks: 1950
  },

  // ==========================================================
  // 4. SAAS DASHBOARDS (Support Desks & Operational Systems)
  // ==========================================================
  {
    id: "site-supports-desk",
    name: "Support Desk & Analytics",
    title: "Support Desk • Query Tracker & Live Analytics",
    url: "https://supports.cc.cd/",
    description: "Student support operations desk, 3D interactive query ticket logger, dual-view records database (Card & Table), Google Sheets API sync, and live analytics KPI dashboard.",
    category: "SaaS Dashboards",
    status: "Live",
    featured: true,
    tags: ["Live Analytics", "Query Tracker", "3D Ticket Preview", "Google Sheets Sync"],
    customThumb: "/projects/supports-desk/01_Analytics_Dashboard.png",
    clicks: 1870
  },
  {
    id: "site-digital-azadi-admin",
    name: "DA Support Admin Console",
    title: "DA Support Ops & SLA Deck",
    url: "https://digital-azadi-support.vercel.app/admin",
    description: "Super-admin operations console featuring real-time ticket triage, Kanban queues, SLA analytics deck, and multi-agent dispatch.",
    category: "SaaS Dashboards",
    status: "Live",
    featured: true,
    tags: ["Admin Console", "Kanban Queue", "SLA Analytics", "Real-Time Telemetry"],
    customThumb: "/projects/digital-azadi-support/04_super_admin_operations_table_view.png",
    clicks: 1890
  },
  {
    id: "site-digital-azadi-support",
    name: "Digital Azadi Support Desk",
    title: "Digital Azadi Support Portal",
    url: "https://digital-azadi-support.vercel.app/",
    description: "Centralized student support operations desk, live query ticket dispatch, SLA tracking, and inquiry management portal.",
    category: "SaaS Dashboards",
    status: "Live",
    featured: true,
    tags: ["Support Portal", "Ticket Dispatch", "React", "Operations OS"],
    customThumb: "/projects/digital-azadi-support/01_public_ticket_submission_form.png",
    clicks: 1750
  },
  {
    id: "site-1",
    name: "My Design Dashboard",
    title: "My Design Dashboard",
    url: "https://daily-taskudpates.lovable.app",
    description: "Centralized developer productivity hub, analytics widgets, and real-time project management dashboard.",
    category: "SaaS Dashboards",
    status: "Live",
    featured: true,
    tags: ["Analytics", "React", "TypeScript", "Tailwind"],
    customThumb: "https://ugc.production.linktr.ee/9a3fd283-21ef-4997-b97c-cc9e4647f16a_ca2ff99729409841cef071b968ef491b.webp?io=true&size=thumbnail-stack_v1_0",
    clicks: 1340
  },
  {
    id: "site-10",
    name: "PMB Product — Task OS",
    title: "PMB Task OS Dashboard",
    url: "https://daily-taskudpates.lovable.app",
    description: "SaaS sprint velocity tracker, telemetry metrics, and interactive team workflow boards.",
    category: "SaaS Dashboards",
    status: "Live",
    featured: true,
    tags: ["KPI Tracking", "Sprint Velocity", "React", "Tailwind"],
    customThumb: "https://ugc.production.linktr.ee/9a3fd283-21ef-4997-b97c-cc9e4647f16a_ca2ff99729409841cef071b968ef491b.webp?io=true&size=thumbnail-stack_v1_0",
    clicks: 1290
  },
  {
    id: "site-22",
    name: "ICanServeU Portal",
    title: "ICanServeU Operations Dashboard",
    url: "https://task.icanserveu.com/",
    description: "Cloud-based operations portal facilitating real-time task delegation, KPI monitoring, and team reporting.",
    category: "SaaS Dashboards",
    status: "Live",
    featured: false,
    tags: ["Operations OS", "Dashboards", "React", "REST API"],
    clicks: 1140
  },
  {
    id: "site-12",
    name: "Hospital Campaign Portal",
    title: "Hospital Lead Funnel & Dashboard",
    url: "https://journeytravel-egypt.com",
    description: "Multi-channel healthcare booking dashboard and patient acquisition funnel with live lead telemetry.",
    category: "SaaS Dashboards",
    status: "Live",
    featured: false,
    tags: ["Lead Telemetry", "Node.js", "React", "API"],
    customThumb: "https://ugc.production.linktr.ee/bbd3ece8-3e31-46d2-a5a9-98b16a018b57_IMG-0307.jpeg?io=true&size=thumbnail-stack_v1_0",
    clicks: 810
  },
  {
    id: "site-2",
    name: "Interactive Resume",
    title: "Interactive Resume & CV Dashboard",
    url: "https://sbresume.lovable.app/",
    description: "Interactive timeline dashboard detailing full-stack experience, skill proficiencies & milestones.",
    category: "SaaS Dashboards",
    status: "Live",
    featured: false,
    tags: ["Interactive Dashboard", "React", "PDF Export"],
    clicks: 1520
  },
  {
    id: "site-5",
    name: "Lovable Portfolio Showcase",
    title: "Lovable Component Dashboard",
    url: "https://sbportfoliosite.lovable.app",
    description: "Interactive component laboratory, design system showcase, and velocity experiment dashboard.",
    category: "SaaS Dashboards",
    status: "Live",
    featured: false,
    tags: ["Component Dashboard", "Web Design"],
    clicks: 1670
  },

  // ==========================================================
  // 5. AI WEB APPS & AGENT SYSTEMS (Bottom Section)
  // ==========================================================
  {
    id: "site-justfarm",
    name: "Just Farm Dairy Hingoli",
    title: "Just Farm Dairy Hingoli",
    url: "https://justfarm.cc.cd/",
    description: "Direct-to-consumer farm fresh A2 dairy & Desi Ghee subscription commerce platform straight from rural Hingoli farm to doorstep.",
    category: "AI Web Apps",
    status: "Live",
    featured: true,
    tags: ["AI Web Apps", "D2C Dairy App", "Subscription", "Delivery SaaS"],
    customThumb: "https://justfarm.cc.cd/assets/buffalo-milk-farm.jpg",
    clicks: 1910
  },
  {
    id: "site-piush-bhandari",
    name: "Piush Bhandari Executive Showcase",
    title: "Piush Bhandari — Senior Projects Leader",
    url: "https://me.piushbhandari.cc.cd/",
    description: "Executive engineering portfolio for Senior Projects Leader & Water Treatment Specialist. Chemical Engineer, CAPM®, and ISO 9001 Lead Auditor showcase.",
    category: "AI Web Apps",
    status: "Live",
    featured: true,
    tags: ["Executive Portfolio", "Chemical Engineering", "Water Treatment", "AI Agentic Developer"],
    customThumb: "https://me.piushbhandari.cc.cd/logo.png",
    clicks: 1820
  },
  {
    id: "site-osk-growth-studio",
    name: "OSK Growth Studio",
    title: "OSK Growth Studio (OGS)",
    url: "https://www.oskgrowthstudio.com/",
    description: "Performance marketing agency platform & paid acquisition engine across Meta and Google for scaling growing businesses.",
    category: "AI Web Apps",
    status: "Live",
    featured: true,
    tags: ["Growth Agency", "Performance Marketing", "Paid Ads", "Lead Gen"],
    customThumb: "https://dedicated-marketing-support.vercel.app/assets/ogs_logo.png",
    clicks: 1620
  },
  {
    id: "site-dhane-master-webinar",
    name: "Dhane Master Webinar",
    title: "Dhane Master M1 Masterclass",
    url: "https://dhane-master-webinar.vercel.app/",
    description: "MSBTE Diploma Basic Mathematics live masterclass enrollment engine & high-converting landing page by Prof. Vishal Dhane.",
    category: "AI Web Apps",
    status: "Live",
    featured: true,
    tags: ["Education Tech", "Webinar Funnel", "High Conversion", "AI Agentic Developer"],
    customThumb: "https://dhane-master-webinar.vercel.app/dhane-mastar-logo.jpg",
    clicks: 1480
  },
  {
    id: "site-vyaparprarambh-webinar",
    name: "VyaparPrarambh Webinar",
    title: "VyaparPrarambh Webinar Funnel",
    url: "https://test-landing-page-woad-one.vercel.app/",
    description: "High-converting webinar registration funnel & business workshop landing engine for Sandeep Bhansali / Digital Azadi.",
    category: "AI Web Apps",
    status: "Live",
    featured: true,
    tags: ["Webinar Funnel", "Landing Page", "Conversion Rate", "Vercel"],
    customThumb: "https://test-landing-page-woad-one.vercel.app/assets/digital-azadi-logo.png",
    clicks: 1540
  },
  {
    id: "site-classmate-cafe",
    name: "ClassMate Cafe Portal",
    title: "ClassMate Cafe Portal",
    url: "https://classmate-cafe-portal.vercel.app/",
    description: "Boho-chic dining portal, interactive digital menu experience & direct table booking engine.",
    category: "AI Web Apps",
    status: "Live",
    featured: true,
    tags: ["Interactive Portal", "Tailwind CSS", "Dining SaaS", "UI/UX"],
    customThumb: "https://classmate-cafe-portal.vercel.app/assets/real/real_cafe_neon.jpg",
    clicks: 1680
  },
  {
    id: "site-14",
    name: "Saoji Khaoji",
    title: "Saoji Khaoji Food-Tech App",
    url: "https://saojikhaojii.vercel.app/",
    description: "Modern web application celebrating heritage culinary dining with dynamic menu routing and cart state.",
    category: "AI Web Apps",
    status: "Live",
    featured: true,
    tags: ["AI Agentic Developer", "Interactive Web App", "Vercel"],
    clicks: 1420
  },
  {
    id: "site-13",
    name: "Classmate Cafe",
    title: "Classmate Cafe Web App",
    url: "https://classmate-cafe-nagpur.vercel.app",
    description: "Interactive campus bistro portal with digital menu exploration and high-impact visual aesthetics.",
    category: "AI Web Apps",
    status: "Live",
    featured: false,
    tags: ["AI Agentic Developer", "Web App", "Framer Motion"],
    customThumb: "https://ugc.production.linktr.ee/3c0efd50-406a-4ebe-8c3b-1593a2e4ca8d_neon-pampas.jpeg?io=true&size=thumbnail-stack_v1_0",
    clicks: 990
  },
  {
    id: "site-15",
    name: "Hr. Amin Ali Panjwani",
    title: "Hr. Amin Ali Panjwani Portal",
    url: "https://hr-amin-ali-panjwani.vercel.app/",
    description: "Holistic healthcare & neurotherapy clinic portal with automated appointment scheduling algorithms.",
    category: "AI Web Apps",
    status: "Live",
    featured: false,
    tags: ["Web App", "Automated Scheduling", "AI Agentic Developer"],
    clicks: 1180
  },
  {
    id: "site-11",
    name: "Shorthand Class LMS",
    title: "Shorthand Class LMS",
    url: "https://sbportfoliosite.lovable.app",
    description: "Steno education academy with timed interactive exam simulation, interactive LMS, and audio dictation engines.",
    category: "AI Web Apps",
    status: "Live",
    featured: false,
    tags: ["AI Web Apps", "EdTech LMS", "Interactive Exams"],
    customThumb: "https://ugc.production.linktr.ee/e876e9a4-1404-4926-ae20-1adbcc5e40d5_id-preview-b54e8e98--084c56d6-8062-434b-9f22-dbe755def61b.lovable.app-1788520865723.png?io=true&size=thumbnail-stack_v1_0",
    clicks: 940
  },
  {
    id: "site-4",
    name: "GitHub Repositories",
    title: "GitHub Open Source & AI Agents",
    url: "https://github.com/Bandebuche",
    description: "Public repositories, open-source AI utilities, and experimental side projects.",
    category: "AI Web Apps",
    status: "Live",
    featured: false,
    tags: ["AI Agents", "Open Source", "TypeScript"],
    clicks: 1480
  }
];
