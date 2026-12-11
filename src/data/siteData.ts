export interface ServiceItem {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  iconName:
    | "Code2"
    | "Smartphone"
    | "Globe"
    | "Megaphone"
    | "SearchCheck"
    | "Clapperboard";
  accent: "blue" | "purple" | "cyan";
  highlights: string[];
  deliverables: string[];
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "Sparkles"
    | "Cpu"
    | "Layout"
    | "BadgeIndianRupee"
    | "Clock"
    | "HeartHandshake";
}

export type PortfolioCategory =
  | "All"
  | "Websites"
  | "Mobile Applications"
  | "Software Solutions"
  | "AI Cinematic Ads"
  | "Digital Marketing";

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  summary: string;
  image: string;
  tags: string[];
  scopeLabel: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  iconName: "Lightbulb" | "PenTool" | "Terminal" | "Rocket";
}

export const COMPANY_INFO = {
  name: "WEB TEAM SERVICES",
  tagline: "Technology & Digital Solutions",
  location: "Ongole, Andhra Pradesh, India",
  phoneDisplay: "+91 7901394765",
  phoneHref: "tel:+917901394765",
  whatsappHref: "https://wa.me/917901394765",
  whatsappNumber: "917901394765",
  copyrightYear: 2026,
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "software-development",
    title: "Software Development",
    shortLabel: "Software Development",
    description:
      "Custom software solutions designed to improve business efficiency and productivity.",
    iconName: "Code2",
    accent: "blue",
    highlights: [
      "Tailored ERP, CRM & workflow automation systems",
      "Scalable cloud-ready backend architectures",
      "Role-based dashboards & real-time reporting",
    ],
    deliverables: ["Architecture Blueprint", "Custom Web/Desktop App", "API Integrations", "Ongoing Maintenance"],
  },
  {
    id: "app-development",
    title: "App Development",
    shortLabel: "Mobile App Development",
    description:
      "Modern Android and iOS applications with seamless user experiences.",
    iconName: "Smartphone",
    accent: "purple",
    highlights: [
      "Native & cross-platform Android and iOS apps",
      "Fluid UI animations & offline-ready performance",
      "Push notifications, payments & analytics built in",
    ],
    deliverables: ["Interactive Prototype", "Android & iOS Builds", "Store Deployment", "Post-Launch Support"],
  },
  {
    id: "website-development",
    title: "Website Development",
    shortLabel: "Website Development",
    description:
      "Responsive, fast, modern and SEO-friendly websites for businesses.",
    iconName: "Globe",
    accent: "cyan",
    highlights: [
      "High-converting corporate & e-commerce websites",
      "Mobile-first layouts with sub-second page loads",
      "Clean semantic markup engineered for search visibility",
    ],
    deliverables: ["Custom UI/UX Design", "Responsive Frontend", "CMS / Admin Panel", "Speed & SEO Setup"],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    shortLabel: "Digital Marketing",
    description:
      "Strategic digital campaigns to increase brand awareness and generate leads.",
    iconName: "Megaphone",
    accent: "blue",
    highlights: [
      "Targeted Meta, Google & social media ad campaigns",
      "Conversion-focused landing funnels & copywriting",
      "Transparent campaign tracking & lead optimization",
    ],
    deliverables: ["Audience Strategy", "Ad Creatives & Copy", "Campaign Management", "Performance Reports"],
  },
  {
    id: "seo",
    title: "SEO",
    shortLabel: "Search Engine Optimization (SEO)",
    description:
      "Search engine optimization to improve website visibility and organic traffic.",
    iconName: "SearchCheck",
    accent: "cyan",
    highlights: [
      "Technical SEO audits, schema & Core Web Vitals",
      "Local Ongole & regional search ranking optimization",
      "Keyword architecture & authority-building content",
    ],
    deliverables: ["Technical SEO Audit", "On-Page Optimization", "Local Search Setup", "Monthly Growth Insights"],
  },
  {
    id: "ai-cinematic-ads",
    title: "AI Cinematic Ads",
    shortLabel: "AI Cinematic Ads",
    description:
      "AI-powered cinematic advertisements and creative promotional videos for brands and businesses.",
    iconName: "Clapperboard",
    accent: "purple",
    highlights: [
      "Studio-grade AI commercial visuals & product films",
      "Scroll-stopping reels, motion graphics & voiceovers",
      "Rapid creative turnaround at fraction of traditional cost",
    ],
    deliverables: ["Concept & Storyboard", "4K AI Video Production", "Sound & Motion Design", "Multi-Format Exports"],
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: "creative-solutions",
    title: "Creative & Innovative Solutions",
    description:
      "Forward-thinking digital engineering blended with AI-driven creative execution that sets your brand apart.",
    iconName: "Sparkles",
  },
  {
    id: "modern-technologies",
    title: "Modern Technologies",
    description:
      "Built on battle-tested frameworks, cloud infrastructure, and contemporary design systems for lasting reliability.",
    iconName: "Cpu",
  },
  {
    id: "user-friendly-designs",
    title: "User-Friendly Designs",
    description:
      "Intuitive interfaces crafted around real user behavior so customers navigate effortlessly on every screen.",
    iconName: "Layout",
  },
  {
    id: "affordable-pricing",
    title: "Affordable Pricing",
    description:
      "Transparent, value-focused packages tailored for growing local businesses, startups, and enterprises alike.",
    iconName: "BadgeIndianRupee",
  },
  {
    id: "on-time-delivery",
    title: "On-Time Delivery",
    description:
      "Structured milestones and disciplined sprint execution ensure your project launches right on schedule.",
    iconName: "Clock",
  },
  {
    id: "customer-focused",
    title: "Customer-Focused Approach",
    description:
      "Direct communication, dedicated consultation, and long-term partnership from first idea to post-launch growth.",
    iconName: "HeartHandshake",
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Websites",
  "Mobile Applications",
  "Software Solutions",
  "AI Cinematic Ads",
  "Digital Marketing",
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "sample-enterprise-web",
    title: "High-Conversion Enterprise Web Platform",
    category: "Websites",
    summary:
      "Sample Showcase: Ultra-fast responsive business web portal with glassmorphic product storytelling, structured SEO architecture, and instant lead capture.",
    image: "/images/portfolio-website.jpg",
    tags: ["Next.js", "Tailwind CSS", "Technical SEO"],
    scopeLabel: "Sample Concept",
  },
  {
    id: "sample-mobile-commerce",
    title: "Cross-Platform Commerce & Booking App",
    category: "Mobile Applications",
    summary:
      "Sample Showcase: Seamless Android & iOS mobile experience featuring smooth gesture navigation, live order tracking, and instant notifications.",
    image: "/images/portfolio-mobile.jpg",
    tags: ["Android & iOS", "UI/UX System", "Push Alerts"],
    scopeLabel: "Sample Concept",
  },
  {
    id: "sample-cloud-erp",
    title: "Operations & Workflow Management Suite",
    category: "Software Solutions",
    summary:
      "Sample Showcase: Custom business operations software with automated billing, inventory monitoring, role-based access, and live analytics.",
    image: "/images/portfolio-software.jpg",
    tags: ["Custom Software", "Cloud API", "Analytics"],
    scopeLabel: "Sample Concept",
  },
  {
    id: "sample-ai-commercial",
    title: "Next-Gen AI Brand Commercial Film",
    category: "AI Cinematic Ads",
    summary:
      "Sample Showcase: High-impact cinematic promotional ad combining AI-generated 3D product scenes, dynamic lighting, and studio sound design.",
    image: "/images/portfolio-ai-ads.jpg",
    tags: ["AI Video", "3D Visuals", "Ad Creatives"],
    scopeLabel: "Sample Concept",
  },
  {
    id: "sample-growth-funnel",
    title: "Omnichannel Lead & SEO Growth Engine",
    category: "Digital Marketing",
    summary:
      "Sample Showcase: Integrated local search optimization and paid performance funnel built to maximize qualified inquiries and brand reach.",
    image: "/images/portfolio-marketing.jpg",
    tags: ["SEO Strategy", "Performance Ads", "Lead Funnels"],
    scopeLabel: "Sample Concept",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Understand Your Idea",
    description:
      "We listen closely to your business goals, target audience, and challenges to define a clear digital roadmap.",
    iconName: "Lightbulb",
  },
  {
    step: "02",
    title: "Plan & Design",
    description:
      "We craft wireframes, interactive UI/UX prototypes, and technical architecture focused on usability and brand impact.",
    iconName: "PenTool",
  },
  {
    step: "03",
    title: "Develop & Test",
    description:
      "Our engineers build with clean, modern code and run rigorous performance, security, and cross-device testing.",
    iconName: "Terminal",
  },
  {
    step: "04",
    title: "Launch & Support",
    description:
      "We deploy smoothly to production and stay by your side with continuous updates, optimization, and growth support.",
    iconName: "Rocket",
  },
];
