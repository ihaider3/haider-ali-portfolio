"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowUpRight, Eye, Check, Code2 } from "lucide-react";
import { BrandIcon } from "./BrandIcon";
import { ScrollReveal } from "./ScrollReveal";
import type { ServiceDetailData } from "./ServiceDetailModal";

const ServiceDetailModal = dynamic(
  () => import("./ServiceDetailModal").then((mod) => mod.ServiceDetailModal),
  { ssr: false }
);

// 8 Existing Digital Marketing Services (Preserved, WebP optimised, factual badges)
const SERVICES_DATA: ServiceDetailData[] = [
  {
    id: "meta-advertising",
    pillarBadge: "PAID PERFORMANCE",
    metricBadge: "FULL-FUNNEL ADS",
    metricColor: "#38BDF8",
    categoryTag: "META ADS ECOSYSTEM",
    title: "Facebook & Instagram Ads",
    subtitle: "Targeted Paid Acquisition & Scaling",
    shortDescription:
      "High-converting paid advertising engineered for laser-focused audience targeting, creative A/B testing, and structured campaign optimization.",
    imageSrc: "/images/services/meta-ads.webp",
    brandIcon: "meta",
    featureTags: ["Meta Ads Manager", "Audience Modeling", "Pixel & CAPI"],
    fullOverview:
      "End-to-end paid advertising infrastructure engineered across Facebook and Instagram feeds, Stories, and Reels. We build full-funnel architectures that combine top-of-funnel brand attraction with hyper-targeted retargeting, custom audience segmentation, and lookalike modeling to maximize advertising return on ad spend (ROAS).",
    businessGrowthImpact: {
      heading: "How Facebook & Instagram Ads Generate Direct Revenue:",
      points: [
        "Reaches high-intent buyers ready to purchase your specific products and services.",
        "Server-side Meta Conversions API (CAPI) prevents iOS data loss and optimizes bidding.",
        "High-converting visual creatives lower cost-per-click (CPC) and dramatically increase ROAS.",
        "Predictable, scalable customer acquisition that grows alongside your monthly ad budget."
      ]
    },
    deliverablesList: [
      "Custom & lookalike audience segmentation",
      "Dynamic creative A/B split testing",
      "Full-funnel campaign architecture",
      "Pixel & Conversions API (CAPI) setup",
      "Continuous bid & budget scaling",
      "Weekly transparent ROAS reports"
    ],
    toolsStack: [
      { name: "meta", label: "Meta Ads Manager" },
      { name: "facebook", label: "Facebook Business" },
      { name: "instagram", label: "Instagram Ads" }
    ],
    whatsappMessage:
      "Hello Haider Ali, I saw your portfolio website.\n\nI am interested in your service:\n📌 *Facebook & Instagram Ads (Meta Advertising)*\n\nPlease share your packages, strategy, and pricing."
  },
  {
    id: "google-ads",
    pillarBadge: "HIGH-INTENT SEARCH",
    metricBadge: "TOP BIDDING",
    metricColor: "#FBBC04",
    categoryTag: "GOOGLE SEARCH & P-MAX",
    title: "Google Ads & PPC Campaigns",
    subtitle: "High-Intent Keyword Architecture & Scaling",
    shortDescription:
      "Capture active buyers at the exact moment of search with high-ROI keyword bidding, local map ads, and Performance Max.",
    imageSrc: "/images/services/google-ads.webp",
    brandIcon: "google-ads",
    featureTags: ["Search & Local", "Keyword Bidding", "P-Max Campaigns"],
    fullOverview:
      "Google Ads puts your business directly in front of prospects who are actively typing search queries for your products and services. We build meticulous keyword architectures with negative keyword filtering, high-converting ad extensions, and conversion tracking to ensure every single penny of ad spend targets commercial-intent prospects.",
    businessGrowthImpact: {
      heading: "Why Google PPC Drives Immediate High-Value Inquiries:",
      points: [
        "Captures prospects at the highest point of buying intent — when they are searching.",
        "Outranks competitors for prime commercial and local industry keywords.",
        "Strict negative keyword controls prevent wasteful ad spend on irrelevant clicks.",
        "Real-time conversion tracking directly measures cost-per-acquisition and ROI."
      ]
    },
    deliverablesList: [
      "High-intent keyword research & architecture",
      "Search, Call-Only & Performance Max setups",
      "Conversion-focused ad copy & extensions",
      "Negative keyword lists & audit",
      "Quality Score optimization",
      "Bid management & budget control"
    ],
    toolsStack: [
      { name: "google-ads", label: "Google Ads" },
      { name: "google", label: "Google Search" },
      { name: "google-analytics", label: "GA4 Tracking" }
    ],
    whatsappMessage:
      "Hello Haider Ali, I saw your portfolio website.\n\nI am interested in your service:\n📌 *Google Ads & PPC Campaigns*\n\nPlease share your packages, strategy, and pricing."
  },
  {
    id: "social-marketing",
    pillarBadge: "ORGANIC REACH",
    metricBadge: "VIRAL SCALE",
    metricColor: "#E1306C",
    categoryTag: "OMNICHANNEL DISTRIBUTION",
    title: "Social Media Marketing",
    subtitle: "Organic Distribution & Viral Growth",
    shortDescription:
      "Viral content architecture across Instagram, TikTok, and YouTube to build unshakeable brand presence and organic buyers.",
    imageSrc: "/images/services/social-marketing.webp",
    brandIcon: "instagram",
    featureTags: ["Viral Reels", "Algorithm Pacing", "Multi-Channel"],
    fullOverview:
      "Turn passive scrollers into passionate brand advocates. We craft algorithmic-first content strategies engineered for Instagram Reels, TikTok, YouTube Shorts, and LinkedIn that leverage trending hooks, visual pacing, and high-retention storytelling to generate viral organic reach without burning money on paid ads.",
    businessGrowthImpact: {
      heading: "How Organic Social Marketing Elevates Your Brand Equity:",
      points: [
        "Builds massive organic distribution and top-of-mind brand recognition.",
        "Positions you as the undisputed authority in your industry.",
        "Fosters an engaged community that continuously generates word-of-mouth referrals.",
        "Establishes a zero-cost organic buyer funnel that supplements paid advertising."
      ]
    },
    deliverablesList: [
      "9:16 Short-form video strategy & scripting",
      "Instagram & TikTok algorithm growth roadmap",
      "Hashtag & audio trend analysis",
      "Audience engagement & community pacing",
      "Cross-platform distribution workflows",
      "Monthly virality & reach audit"
    ],
    toolsStack: [
      { name: "instagram", label: "Instagram" },
      { name: "tiktok", label: "TikTok" },
      { name: "youtube", label: "YouTube" }
    ],
    whatsappMessage:
      "Hello Haider Ali, I saw your portfolio website.\n\nI am interested in your service:\n📌 *Social Media Marketing (Viral Growth & Reels)*\n\nPlease share your packages, strategy, and pricing."
  },
  {
    id: "social-management",
    pillarBadge: "DAILY OPERATIONS",
    metricBadge: "100% UPTIME",
    metricColor: "#22C55E",
    categoryTag: "FULL ACCOUNT GOVERNANCE",
    title: "Social Media Management",
    subtitle: "Complete Page Governance & 24/7 DMs",
    shortDescription:
      "Daily page operations, scheduled publishing, proactive community moderation, and round-the-clock customer inbox closing.",
    imageSrc: "/images/services/social-management.webp",
    brandIcon: "facebook",
    featureTags: ["Post Scheduling", "24/7 DM Closing", "Page Governance"],
    fullOverview:
      "Complete hands-off peace of mind for business owners. We take over the day-to-day governance of your commercial social media profiles, managing your monthly content calendar, scheduled publishing, copyright-safe audio, community comment moderation, and rapid 24/7 DM response closing that turns inquiries into confirmed clients.",
    businessGrowthImpact: {
      heading: "How Professional Management Converts Inquiries Into Revenue:",
      points: [
        "Rapid response times in DMs capture warm leads before they contact competitors.",
        "Consistent posting schedule keeps your brand active and algorithms favorable.",
        "Professional community moderation protects brand reputation from spam and negativity.",
        "Frees up your core business hours so you can focus entirely on fulfillment."
      ]
    },
    deliverablesList: [
      "Monthly structured content calendar",
      "Automated post scheduling & captioning",
      "Proactive comment & review moderation",
      "24/7 direct message (DM) response workflows",
      "Profile & bio conversion optimization",
      "Monthly account performance debrief"
    ],
    toolsStack: [
      { name: "facebook", label: "Facebook Page" },
      { name: "meta", label: "Meta Business Suite" },
      { name: "whatsapp", label: "WhatsApp CRM" }
    ],
    whatsappMessage:
      "Hello Haider Ali, I saw your portfolio website.\n\nI am interested in your service:\n📌 *Social Media Management (Page Governance & 24/7 DMs)*\n\nPlease share your packages, strategy, and pricing."
  },
  {
    id: "lead-generation",
    pillarBadge: "HIGH-TICKET PIPELINE",
    metricBadge: "WHATSAPP FUNNELS",
    metricColor: "#25D366",
    categoryTag: "DIRECT CLIENT ACQUISITION",
    title: "High-Intent Lead Generation",
    subtitle: "Direct WhatsApp CRM Pipelines",
    shortDescription:
      "Acquisition funnels routing pre-qualified customer inquiries directly into your WhatsApp inbox.",
    imageSrc: "/images/services/lead-generation.webp",
    brandIcon: "whatsapp",
    featureTags: ["WhatsApp Funnels", "Instant Lead Forms", "Lead Qualification"],
    fullOverview:
      "Engineered for real estate developers, healthcare practices, and service companies. We combine qualification questionnaires, Instant Lead Forms, and direct WhatsApp routing, ensuring your sales team speaks to qualified prospects ready to inquire.",
    businessGrowthImpact: {
      heading: "The Power of Direct-to-WhatsApp Client Acquisition:",
      points: [
        "Direct WhatsApp conversations ensure faster response times than standard email follow-ups.",
        "Qualifying questions filter out mismatched inquiries before sales calls.",
        "Frictionless booking experience simplifies your customer inquiry flow.",
        "Consistent lead routing straight to your business WhatsApp and spreadsheets."
      ]
    },
    deliverablesList: [
      "High-converting Instant Lead Form setup",
      "Direct-to-WhatsApp routing & automation",
      "Custom lead qualification questionnaires",
      "CRM & spreadsheet lead integration",
      "Follow-up message template scripts",
      "Cost-Per-Lead (CPL) reduction audits"
    ],
    toolsStack: [
      { name: "whatsapp", label: "WhatsApp Direct" },
      { name: "meta", label: "Meta Instant Forms" },
      { name: "phone", label: "Direct Calling" }
    ],
    whatsappMessage:
      "Hello Haider Ali, I saw your portfolio website.\n\nI am interested in your service:\n📌 *High-Intent Lead Generation (Direct WhatsApp Funnels)*\n\nPlease share your packages, strategy, and pricing."
  },
  {
    id: "creative-design",
    pillarBadge: "CREATIVE DIRECTION",
    metricBadge: "HIGH CTR VISUALS",
    metricColor: "#F59E0B",
    categoryTag: "COMMERCIAL VISUAL IDENTITY",
    title: "Post & Creative Design",
    subtitle: "Scroll-Stopping Visuals & 9:16 Reels",
    shortDescription:
      "Studio-grade ad creatives crafted in Adobe Photoshop, Illustrator, and Premiere Pro designed to stop the scroll and drive conversions.",
    imageSrc: "/images/services/creative-design.webp",
    brandIcon: "photoshop",
    featureTags: ["Photoshop Ps", "Illustrator Ai", "Viral 9:16 Reels"],
    fullOverview:
      "In digital advertising, your creative is your targeting. We design scroll-stopping high-CTR static ad banners, carousel infographics, 3D real estate visual showcases, and kinetic typography video reels in Adobe Photoshop, Illustrator, and Premiere Pro that communicate value instantly and make clicking irresistible.",
    businessGrowthImpact: {
      heading: "Why Premium Visual Creatives Make Campaigns Profitable:",
      points: [
        "High CTR ad creatives directly lower Facebook & Google CPM ad costs.",
        "Clean, luxurious branding creates immediate consumer trust and credibility.",
        "Platform-native 9:16 formats blend seamlessly into modern social feeds.",
        "Consistent aesthetic builds memorable, iconic brand positioning."
      ]
    },
    deliverablesList: [
      "Adobe Photoshop high-CTR ad banners",
      "Multi-slide carousel educational graphics",
      "Adobe Illustrator vector branding assets",
      "Premiere Pro 9:16 vertical video reel edits",
      "Story banners & interactive polls",
      "Source files & complete visual kits"
    ],
    toolsStack: [
      { name: "photoshop", label: "Photoshop Ps" },
      { name: "illustrator", label: "Illustrator Ai" },
      { name: "premiere", label: "Premiere Pr" }
    ],
    whatsappMessage:
      "Hello Haider Ali, I saw your portfolio website.\n\nI am interested in your service:\n📌 *Post & Creative Design (Ad Creatives, Banners & Reels)*\n\nPlease share your packages, strategy, and pricing."
  },
  {
    id: "seo-ranking",
    pillarBadge: "ORGANIC VISIBILITY",
    metricBadge: "PAGE #1 GOOGLE",
    metricColor: "#34A853",
    categoryTag: "SEARCH ENGINE OPTIMIZATION",
    title: "Search Engine Optimization (SEO)",
    subtitle: "Google #1 First-Page Rankings",
    shortDescription:
      "Sustainable organic search visibility, high-authority keyword ranking, and local Google Business Profile optimization.",
    imageSrc: "/images/services/seo-ranking.webp",
    brandIcon: "google",
    featureTags: ["On-Page SEO", "Local Maps", "Technical Audits"],
    fullOverview:
      "Long-term digital dominance through white-hat SEO. We conduct deep technical website audits, optimize on-page content structures, establish local Google Business Profile supremacy in your city, and execute authoritative backlink architectures that push your company to Position #1 on Google search results.",
    businessGrowthImpact: {
      heading: "How First-Page Google SEO Generates Compounding Inquiries:",
      points: [
        "Earns organic 24/7 web traffic without paying per click to ad networks.",
        "Local SEO maps optimization dominates nearby customers searching for local services.",
        "First-page placement establishes massive perceived industry authority.",
        "Compounding results that continue delivering leads month after month."
      ]
    },
    deliverablesList: [
      "Complete technical & site speed SEO audit",
      "Keyword intent mapping & content hierarchy",
      "On-page meta tags, schema markup & headings",
      "Google Business Profile (Local Maps) ranking",
      "Competitor backlink gap analysis",
      "Monthly organic keyword ranking reports"
    ],
    toolsStack: [
      { name: "google", label: "Google Ranking" },
      { name: "analytics", label: "Search Console" },
      { name: "google-ads", label: "Search Signals" }
    ],
    whatsappMessage:
      "Hello Haider Ali, I saw your portfolio website.\n\nI am interested in your service:\n📌 *Search Engine Optimization (SEO & Google Rank #1)*\n\nPlease share your packages, strategy, and pricing."
  },
  {
    id: "analytics-tracking",
    pillarBadge: "DATA INTELLIGENCE",
    metricBadge: "CAPI & GA4",
    metricColor: "#00A9FF",
    categoryTag: "MEASUREMENT & PIXEL",
    title: "Analytics, GA4 & Conversion Tracking",
    subtitle: "Precision Measurement & CAPI",
    shortDescription:
      "Eliminate tracking blind spots with server-side Meta Conversions API (CAPI), Google Analytics 4, and custom GTM telemetry.",
    imageSrc: "/images/services/analytics-tracking.webp",
    brandIcon: "google-analytics",
    featureTags: ["GA4 Setup", "Tag Manager", "Meta CAPI"],
    fullOverview:
      "You cannot improve what you cannot measure. With modern privacy barriers and browser tracking restrictions, standard browser cookies can miss conversion events. We build robust server-side Meta Conversions API (CAPI) and Google Analytics 4 setups via Google Tag Manager to keep attribution clear.",
    businessGrowthImpact: {
      heading: "How Server-Side Tracking Supports Campaign Optimization:",
      points: [
        "Feeds ad platforms accurate conversion signals to improve campaign delivery.",
        "Reduces data gaps caused by browser privacy restrictions.",
        "Tracks customer journeys from initial ad click to contact inquiry.",
        "Provides clarity on which campaigns generate real inquiries."
      ]
    },
    deliverablesList: [
      "Google Analytics 4 (GA4) custom event telemetry",
      "Server-side Meta Conversions API (CAPI) setup",
      "Google Tag Manager (GTM) data layer configuration",
      "Custom purchase, lead & scroll event triggers",
      "Cross-domain & booking tracking",
      "Data accuracy validation & audit"
    ],
    toolsStack: [
      { name: "google-analytics", label: "Google Analytics 4" },
      { name: "google-tag-manager", label: "Tag Manager" },
      { name: "meta", label: "Meta CAPI" }
    ],
    whatsappMessage:
      "Hello Haider Ali, I saw your portfolio website.\n\nI am interested in your service:\n📌 *Analytics, GA4 & Meta Conversions API (CAPI) Tracking*\n\nPlease share your packages, strategy, and pricing."
  }
];

// 3 New Web Development Services
const WEB_DEV_SERVICES_DATA: ServiceDetailData[] = [
  {
    id: "website-development",
    pillarBadge: "WEB DEVELOPMENT",
    metricBadge: "CUSTOM BUILD",
    metricColor: "#38BDF8",
    categoryTag: "NEXT.JS • REACT • HTML/CSS",
    title: "Website Development",
    subtitle: "Business Websites, Company Profiles & Landing Pages",
    shortDescription:
      "Fast, mobile-responsive business websites, company profiles, and ad landing pages built to convert visitors into WhatsApp inquiries.",
    imageSrc: "/images/services/web-development.webp",
    brandIcon: "nextjs",
    featureTags: ["Business Websites", "Company Profiles", "Landing Pages"],
    fullOverview:
      "Modern, responsive websites engineered with Next.js, TypeScript, Tailwind CSS, or clean HTML/CSS/JavaScript. Every site is structured so paid ads and organic search traffic land on clear, fast-loading pages designed around real business conversions.",
    businessGrowthImpact: {
      heading: "Why Building Websites + Marketing Together Works Better:",
      points: [
        "Landing pages match your ad copy and offer directly without agency handoff delays.",
        "Mobile-first layouts ensure visitors on 360px+ phones can read and inquire easily.",
        "Direct WhatsApp buttons and inquiry forms connect visitors straight to your inbox.",
        "Deployed reliably on Vercel with clean URLs and fast global delivery."
      ]
    },
    deliverablesList: [
      "Custom business websites & company profiles",
      "Ad-ready conversion landing pages",
      "Mobile, tablet & desktop responsive UI",
      "WhatsApp & contact form lead integration",
      "Clean code with Next.js / TypeScript or HTML/CSS",
      "Production deployment on Vercel"
    ],
    toolsStack: [
      { name: "nextjs", label: "Next.js & React" },
      { name: "typescript", label: "TypeScript" },
      { name: "vercel", label: "Vercel Hosting" }
    ],
    whatsappMessage:
      "Hello Haider Ali, I saw your portfolio website.\n\nI am interested in your service:\n📌 *Website Development (Business Website / Landing Page)*\n\nPlease share your process and pricing."
  },
  {
    id: "web-tools-calculators",
    pillarBadge: "WEB PRODUCTS",
    metricBadge: "LIVE TOOLS",
    metricColor: "#F3CF7A",
    categoryTag: "CUSTOM ONLINE APPLICATIONS",
    title: "Web Tools & Calculators",
    subtitle: "Custom Online Tools, Invoice & Document Generators",
    shortDescription:
      "Custom interactive calculators and business document generators (invoices, quotations, receipts, salary slips) built for real everyday utility.",
    imageSrc: "/images/services/web-tools.webp",
    brandIcon: "code",
    featureTags: ["Calculators", "Invoice Generators", "PDF & WhatsApp"],
    fullOverview:
      "Interactive browser-based tools engineered for usability, speed, and organic search discovery — proven through live products like CalculationHub and Easy Invoice Tools.",
    businessGrowthImpact: {
      heading: "How Useful Web Tools Build Organic Traffic & Authority:",
      points: [
        "Attracts organic search users looking for practical calculators and document makers.",
        "Client-side logic keeps user inputs fast and private in the browser.",
        "Built-in PDF/print exports and WhatsApp sharing make tools effortless on mobile.",
        "Supports multilingual interfaces such as English and Roman Urdu when needed."
      ]
    },
    deliverablesList: [
      "Custom financial, tax & utility calculators",
      "Invoice, quotation, receipt & salary slip generators",
      "PDF/print layout & WhatsApp share workflows",
      "Fast client-side TypeScript calculation logic",
      "English + Roman Urdu interface options",
      "SEO-structured tool pages for search discovery"
    ],
    toolsStack: [
      { name: "typescript", label: "TypeScript" },
      { name: "nextjs", label: "Next.js App Router" },
      { name: "vercel", label: "Vercel Edge" }
    ],
    whatsappMessage:
      "Hello Haider Ali, I saw your portfolio website.\n\nI am interested in your service:\n📌 *Web Tools & Calculators Development*\n\nPlease share how we can build a custom online tool."
  },
  {
    id: "website-seo-speed",
    pillarBadge: "TECHNICAL SEO",
    metricBadge: "CORE WEB VITALS",
    metricColor: "#22C55E",
    categoryTag: "PERFORMANCE & INDEXING",
    title: "Website SEO & Speed Optimisation",
    subtitle: "Fast Mobile Load, Schema & Technical Hygiene",
    shortDescription:
      "Improve mobile load speed, eliminate layout shifts, compress assets to WebP/AVIF, and configure clean metadata and JSON-LD schema.",
    imageSrc: "/images/services/web-speed-seo.webp",
    brandIcon: "google",
    featureTags: ["Mobile Speed", "WebP/AVIF", "JSON-LD Schema"],
    fullOverview:
      "Technical SEO and Core Web Vitals optimization so both visitors and search engines experience fast, stable pages. Ideal for existing business websites that load slowly on mobile or lack structured metadata.",
    businessGrowthImpact: {
      heading: "Why Website Speed & Technical SEO Matter:",
      points: [
        "Faster mobile pages reduce bounce rate from paid Meta and Google Ads clicks.",
        "WebP/AVIF image optimization and lazy loading lower mobile data weight.",
        "Explicit image sizing prevents layout shift (CLS) while scrolling.",
        "Structured JSON-LD schema, Open Graph, and sitemaps aid Google indexing."
      ]
    },
    deliverablesList: [
      "Image compression (WebP/AVIF) & lazy loading",
      "Explicit width/height sizing for zero layout shift",
      "Hero preload & non-critical script deferral",
      "Meta titles, Open Graph & Twitter tags",
      "JSON-LD structured data, robots.txt & sitemap.xml",
      "Mobile responsiveness audit (360px+ viewports)"
    ],
    toolsStack: [
      { name: "google", label: "Google Indexing" },
      { name: "google-analytics", label: "GA4 Telemetry" },
      { name: "nextjs", label: "Web Performance" }
    ],
    whatsappMessage:
      "Hello Haider Ali, I saw your portfolio website.\n\nI am interested in your service:\n📌 *Website SEO & Speed Optimisation*\n\nPlease review my website and share next steps."
  }
];

export const ServicesSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceDetailData | null>(null);

  const handleSelectServiceForContact = (serviceTitle: string) => {
    let mapped = serviceTitle;
    const lower = serviceTitle.toLowerCase();
    if (lower.includes("website development")) mapped = "Website Development";
    else if (lower.includes("web tools") || lower.includes("calculator")) mapped = "Web Tools / Calculators";
    else if (lower.includes("speed")) mapped = "Website SEO & Speed Optimisation";
    else if (lower.includes("facebook") || lower.includes("meta")) mapped = "Meta Ads";
    else if (lower.includes("google ads")) mapped = "Google Ads";
    else if (lower.includes("management")) mapped = "Social Media Management";
    else if (lower.includes("social media marketing")) mapped = "Content & Creative";
    else if (lower.includes("lead")) mapped = "Lead Generation";
    else if (lower.includes("creative")) mapped = "Content & Creative";
    else if (lower.includes("seo")) mapped = "SEO";
    else if (lower.includes("analytics")) mapped = "Analytics & Tracking";

    window.dispatchEvent(new CustomEvent("mh-select-service", { detail: mapped }));
  };

  return (
    <section
      id="services"
      aria-label="Digital Marketing Services"
      className="py-14 sm:py-20 lg:py-24 relative overflow-hidden w-full scroll-mt-24"
    >
      {/* Radiant Glowing Ambient Atmosphere - Bright & Luminous */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[radial-gradient(circle,rgba(212,175,55,0.22)_0%,rgba(30,64,175,0.25)_45%,transparent_75%)] blur-3xl pointer-events-none -z-10 animate-ambient-glow" />
      <div className="absolute top-1/3 right-0 w-[550px] h-[550px] bg-[radial-gradient(circle,rgba(56,189,248,0.2)_0%,transparent_70%)] blur-2xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(212,175,55,0.2)_0%,transparent_70%)] blur-2xl pointer-events-none -z-10" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 relative z-10 w-full">
        {/* Section Header: Specular Metallic Gold "SERVICES" Pill Badge */}
        <ScrollReveal delay={0} className="text-center max-w-4xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-gradient-to-r from-[#D4AF37]/30 via-[#F3CF7A]/40 to-[#8F6A2A]/30 border-2 border-[#D4AF37] shadow-[0_0_28px_rgba(212,175,55,0.45)] mb-4 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFF4C2] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#D4AF37]"></span>
            </span>
            <span className="text-xs sm:text-sm font-black tracking-[0.25em] metallic-gold-text uppercase">
              SERVICES
            </span>
            <span className="text-white/30">|</span>
            <span className="text-xs text-slate-300 font-semibold tracking-wider uppercase">
              Digital Marketing &amp; Web Development
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-[2.85rem] font-extrabold tracking-tight leading-tight whitespace-normal text-white">
            <span className="metallic-gold-heading">
              MARKETING &amp; WEB DEVELOPMENT SERVICES
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto mt-3 font-medium">
            End-to-end digital marketing campaigns paired with fast business websites and custom online tools. Click <strong className="text-[#FFF4C2]">&ldquo;View Full Details&rdquo;</strong> on any card to explore deliverables.
          </p>
        </ScrollReveal>

        {/* 8 Existing Marketing Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 sm:gap-7">
          {SERVICES_DATA.map((service, index) => (
            <ScrollReveal
              key={service.id}
              delay={(index % 4) * 60}
              className="h-full flex"
            >
              {/* Outer Illuminated Frame */}
              <div
                onClick={() => setSelectedService(service)}
                className="w-full rounded-[24px] p-[2px] bg-gradient-to-b from-[#FFF4C2]/75 via-[#D4AF37]/50 to-[#38BDF8]/40 shadow-[0_12px_35px_rgba(2,6,18,0.9),0_0_20px_rgba(212,175,55,0.22)] hover:shadow-[0_20px_50px_rgba(2,6,18,0.98),0_0_40px_rgba(212,175,55,0.55),0_0_25px_rgba(56,189,248,0.35)] hover:-translate-y-2 transition-all duration-300 group cursor-pointer flex flex-col"
              >
                {/* Inner Card Container with Rich Glossy Dark Blue Glass */}
                <div className="w-full h-full rounded-[22px] bg-gradient-to-b from-[#091A3E] via-[#05112B] to-[#020718] flex flex-col justify-between overflow-hidden">
                  {/* Top Framed Visual Window */}
                  <div className="p-3 pb-0">
                    <div className="relative w-full h-44 sm:h-48 rounded-[16px] overflow-hidden border-2 border-[#D4AF37]/45 shadow-[0_6px_25px_rgba(0,0,0,0.7)] bg-[#020612] group-hover:border-[#FFF4C2] transition-colors">
                      <Image
                        src={service.imageSrc}
                        alt={`${service.title} visual`}
                        width={800}
                        height={500}
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                        className="w-full h-full object-cover object-center brightness-105 contrast-105 group-hover:scale-110 transition-transform duration-500 ease-out"
                      />
                      
                      {/* Subtle Clean Bottom Gradient (Preserves 90% Image Brightness) */}
                      <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#05112B] to-transparent pointer-events-none" />

                      {/* Top Badges (NO NUMBERS! Clean Pill Framing) */}
                      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5 z-10">
                        <span className="text-[10px] font-black tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-[#020614]/90 border border-[#D4AF37]/70 text-[#FFF4C2] shadow-md backdrop-blur-md">
                          {service.pillarBadge}
                        </span>
                        <span
                          className="text-[10px] font-black tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-[#020614]/90 border border-white/25 shadow-md backdrop-blur-md"
                          style={{ color: service.metricColor || "#38BDF8" }}
                        >
                          {service.metricBadge}
                        </span>
                      </div>

                      {/* Bottom-right Official Brand Icon Badge */}
                      <div className="absolute bottom-2.5 right-2.5 z-10 w-8 h-8 rounded-xl bg-[#03091E]/95 border border-[#D4AF37]/60 shadow-[0_0_12px_rgba(212,175,55,0.4)] flex items-center justify-center p-1.5 backdrop-blur-md group-hover:scale-115 transition-transform">
                        <BrandIcon name={service.brandIcon} size={17} mode="authentic" />
                      </div>
                    </div>
                  </div>

                  {/* LOWER CHAMBER: Highly Prominent Highlighted Service Name & Short Text */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Category Label with Glowing Cyan Accent */}
                      <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-[#38BDF8] uppercase tracking-wider mb-2 px-2 py-0.5 rounded-md bg-[#38BDF8]/10 border border-[#38BDF8]/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
                        <span>{service.categoryTag}</span>
                      </div>

                      {/* HIGHLY PROMINENT & HIGHLIGHTED SERVICE TITLE (User-Requested) */}
                      <h3 className="text-lg sm:text-[1.25rem] font-black tracking-tight leading-snug mb-1.5 metallic-gold-heading">
                        {service.title}
                      </h3>

                      {/* Highlighted Value Subtitle */}
                      <p className="text-xs sm:text-[13px] font-bold metallic-gold-subtle mb-2.5 leading-snug flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-[#F3CF7A]" />
                        <span>{service.subtitle}</span>
                      </p>

                      {/* Short Concise Description (Compact box height) */}
                      <p className="text-xs text-slate-200 leading-relaxed mb-3.5 line-clamp-2">
                        {service.shortDescription}
                      </p>

                      {/* Feature Chips with Gold Trim */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {service.featureTags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#040C22] border border-[#D4AF37]/30 text-slate-200 shadow-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-2 mt-auto pt-3 border-t border-[#D4AF37]/25" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => setSelectedService(service)}
                        className="w-full py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-[#0B1E48] to-[#061435] hover:from-[#D4AF37]/30 hover:to-[#F3CF7A]/30 border-2 border-[#D4AF37]/70 hover:border-[#FFF4C2] text-xs font-black tracking-wider text-[#FFF4C2] flex items-center justify-center gap-2 transition-all duration-200 shadow-[0_0_15px_rgba(212,175,55,0.25)] hover:shadow-[0_0_25px_rgba(212,175,55,0.5)] cursor-pointer"
                      >
                        <Eye className="w-4 h-4 text-[#F3CF7A]" />
                        <span>VIEW FULL DETAILS</span>
                      </button>

                      <a
                        href={`https://wa.me/923312018512?text=${encodeURIComponent(
                          service.whatsappMessage
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-3.5 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs font-black tracking-wider flex items-center justify-center gap-2 transition-all duration-200 shadow-[0_0_20px_rgba(37,211,102,0.45)] hover:shadow-[0_0_30px_rgba(37,211,102,0.7)] cursor-pointer"
                      >
                        <BrandIcon name="whatsapp" size={17} mode="monochrome" className="text-white fill-white shrink-0" />
                        <span className="text-white font-black tracking-wide">INQUIRE ON WHATSAPP</span>
                        <ArrowUpRight className="w-4 h-4 text-white shrink-0" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* 3 New Web Development Services */}
        <div className="mt-14 sm:mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-[#D4AF37]/25">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#050D24] border border-[#38BDF8]/40 mb-3">
                <Code2 className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#38BDF8]">
                  Web Development Services
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Websites, Online Tools &amp;{" "}
                <span className="metallic-gold-heading">Technical Speed Optimisation</span>
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md">
              Built so your ads and SEO send visitors to fast, clear pages and tools that convert.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {WEB_DEV_SERVICES_DATA.map((service) => (
              <div
                key={service.id}
                onClick={() => setSelectedService(service)}
                className="w-full rounded-[24px] p-[2px] bg-gradient-to-b from-[#38BDF8]/60 via-[#D4AF37]/50 to-[#FFF4C2]/40 shadow-[0_12px_35px_rgba(2,6,18,0.9),0_0_20px_rgba(56,189,248,0.16)] hover:shadow-[0_20px_50px_rgba(2,6,18,0.98),0_0_40px_rgba(212,175,55,0.45)] hover:-translate-y-1.5 transition-all duration-300 group cursor-pointer flex flex-col"
              >
                <div className="w-full h-full rounded-[22px] bg-gradient-to-b from-[#091A3E] via-[#05112B] to-[#020718] flex flex-col justify-between overflow-hidden">
                  <div className="p-3 pb-0">
                    <div className="relative w-full h-44 sm:h-48 rounded-[16px] overflow-hidden border-2 border-[#D4AF37]/45 bg-[#020612] group-hover:border-[#FFF4C2] transition-colors">
                      <Image
                        src={service.imageSrc}
                        alt={`${service.title} preview`}
                        width={800}
                        height={500}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5 z-10">
                        <span className="text-[10px] font-black tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-[#020614]/90 border border-[#D4AF37]/70 text-[#FFF4C2]">
                          {service.pillarBadge}
                        </span>
                        <span
                          className="text-[10px] font-black tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-[#020614]/90 border border-white/25"
                          style={{ color: service.metricColor || "#38BDF8" }}
                        >
                          {service.metricBadge}
                        </span>
                      </div>
                      <div className="absolute bottom-2.5 right-2.5 z-10 w-8 h-8 rounded-xl bg-[#03091E]/95 border border-[#D4AF37]/60 flex items-center justify-center p-1.5">
                        <BrandIcon name={service.brandIcon} size={17} mode="authentic" />
                      </div>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-[#38BDF8] uppercase tracking-wider mb-2 px-2 py-0.5 rounded-md bg-[#38BDF8]/10 border border-[#38BDF8]/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                        <span>{service.categoryTag}</span>
                      </div>

                      <h4 className="text-lg sm:text-[1.25rem] font-black tracking-tight leading-snug mb-1.5 metallic-gold-heading">
                        {service.title}
                      </h4>

                      <p className="text-xs sm:text-[13px] font-bold metallic-gold-subtle mb-2.5 leading-snug">
                        {service.subtitle}
                      </p>

                      <p className="text-xs text-slate-200 leading-relaxed mb-3.5">
                        {service.shortDescription}
                      </p>

                      {/* Deliverables List Directly Visible */}
                      <ul className="space-y-1.5 mb-4 pt-3 border-t border-white/10">
                        {service.deliverablesList.slice(0, 4).map((del, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2 text-xs text-slate-200">
                            <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2 mt-auto pt-3 border-t border-[#D4AF37]/25" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => setSelectedService(service)}
                        className="w-full py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-[#0B1E48] to-[#061435] hover:from-[#D4AF37]/30 hover:to-[#F3CF7A]/30 border-2 border-[#D4AF37]/70 hover:border-[#FFF4C2] text-xs font-black tracking-wider text-[#FFF4C2] flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
                      >
                        <Eye className="w-4 h-4 text-[#F3CF7A]" />
                        <span>VIEW FULL DETAILS</span>
                      </button>

                      <a
                        href={`https://wa.me/923312018512?text=${encodeURIComponent(service.whatsappMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-3.5 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs font-black tracking-wider flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
                      >
                        <BrandIcon name="whatsapp" size={17} mode="monochrome" className="text-white fill-white shrink-0" />
                        <span className="text-white font-black tracking-wide">INQUIRE ON WHATSAPP</span>
                        <ArrowUpRight className="w-4 h-4 text-white shrink-0" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Modal for "View Full Detail" */}
      <ServiceDetailModal
        isOpen={Boolean(selectedService)}
        onClose={() => setSelectedService(null)}
        service={selectedService}
        onSelectServiceForContact={handleSelectServiceForContact}
      />
    </section>
  );
};
