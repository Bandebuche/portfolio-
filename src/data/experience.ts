export interface WorkExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
}

export const WORK_EXPERIENCE: WorkExperienceItem[] = [
  {
    id: "digital-azadi",
    role: "Web Developer & SaaS Developer",
    company: "Digital Azadi Private Limited LLC",
    period: "December 2025 – Present",
    current: true,
  },
  {
    id: "delaware-kpo",
    role: "WordPress Developer",
    company: "Delaware KPO IT, LLC",
    period: "May 2025 – December 2025",
    current: false,
  },
  {
    id: "minimum-code-culture",
    role: "WordPress & Shopify Developer",
    company: "Minimum Code Culture",
    period: "January 2024 – April 2025",
    current: false,
  },
  {
    id: "picker-online",
    role: "WordPress Developer",
    company: "Picker Online Company",
    period: "December 2022 – January 2024",
    current: false,
  },
];
