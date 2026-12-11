import React from "react";
import { OWNER_INFO, FAQ_LIST } from "../data/portfolioData";

export const StructuredData: React.FC = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://mhmarketing.vercel.app/#person",
        "name": OWNER_INFO.name,
        "jobTitle": "Digital Marketing & Web Development Professional",
        "description": OWNER_INFO.bioShort,
        "telephone": OWNER_INFO.phoneClean,
        "email": OWNER_INFO.email,
        "url": "https://mhmarketing.vercel.app/",
        "image": "https://mhmarketing.vercel.app/images/profile/haider-portrait.webp",
        "alumniOf": {
          "@type": "CollegeOrUniversity",
          "name": "Virtual University of Pakistan"
        },
        "sameAs": [
          OWNER_INFO.socials.facebook,
          OWNER_INFO.socials.instagram,
          OWNER_INFO.socials.linkedin,
          OWNER_INFO.socials.youtube,
          OWNER_INFO.socials.tiktok
        ],
        "knowsAbout": [
          "Digital Marketing",
          "Meta Ads",
          "Facebook Advertising",
          "Instagram Marketing",
          "Google Ads",
          "Search Engine Optimization (SEO)",
          "Lead Generation",
          "Social Media Management",
          "Content Strategy",
          "Analytics & Tracking",
          "Web Development",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "Node.js",
          "Python",
          "HTML/CSS",
          "Tailwind CSS",
          "WordPress",
          "Vercel",
          "Web Tools & Calculators",
          "Website Speed & SEO Optimisation"
        ],
        "worksFor": {
          "@id": "https://mhmarketing.vercel.app/#organization"
        },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Islamabad",
          "addressRegion": "Federal",
          "addressCountry": "PK"
        }
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://mhmarketing.vercel.app/#organization",
        "name": OWNER_INFO.brandName,
        "url": "https://mhmarketing.vercel.app/",
        "logo": "https://mhmarketing.vercel.app/images/logo/mh-marketing-512.png",
        "image": "https://mhmarketing.vercel.app/images/og-logo.png?v=logo-v5",
        "description": "Digital Marketing and Web Development services by Haider Ali (MH Marketing, Islamabad) serving Pakistan, UK, USA, UAE, and Saudi Arabia.",
        "telephone": OWNER_INFO.phoneClean,
        "email": OWNER_INFO.email,
        "priceRange": "$$",
        "openingHours": "Mo-Sa 09:00-21:00",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Islamabad",
          "addressRegion": "Federal",
          "addressCountry": "PK"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "33.6844",
          "longitude": "73.0479"
        },
        "areaServed": [
          { "@type": "Country", "name": "Pakistan" },
          { "@type": "Country", "name": "United Kingdom" },
          { "@type": "Country", "name": "United States" },
          { "@type": "Country", "name": "United Arab Emirates" },
          { "@type": "Country", "name": "Saudi Arabia" }
        ],
        "founder": {
          "@id": "https://mhmarketing.vercel.app/#person"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Digital Marketing & Web Development Services",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Social Media Management",
                "description": "Page management, content planning, and audience engagement across Meta and social channels."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Meta Advertising (Facebook & Instagram Ads)",
                "description": "Targeted Facebook & Instagram ad campaign setup, audience segmentation, and creative testing."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Google Ads & PPC Search Campaigns",
                "description": "High-intent keyword targeting, Search campaigns, and conversion tracking."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Search Engine Optimization (SEO)",
                "description": "On-page optimization, technical SEO, and local search visibility."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Lead Generation",
                "description": "Lead capture funnels connecting ads to landing pages and direct WhatsApp inquiries."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Website Development",
                "description": "Business websites, company profiles, and conversion-ready landing pages."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Web Tools & Calculators",
                "description": "Custom online tools, financial calculators, and invoice/document generators."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Website SEO & Speed Optimisation",
                "description": "Mobile speed tuning, WebP/AVIF image optimisation, metadata, and structured schema."
              }
            }
          ]
        },
        "sameAs": [
          OWNER_INFO.socials.facebook,
          OWNER_INFO.socials.instagram,
          OWNER_INFO.socials.linkedin,
          OWNER_INFO.socials.youtube,
          OWNER_INFO.socials.tiktok
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://mhmarketing.vercel.app/#website",
        "url": "https://mhmarketing.vercel.app/",
        "name": "MH Marketing — Haider Ali Digital Marketing & Web Development Portfolio",
        "description": "Digital Marketing & Web Development portfolio of Haider Ali (MH Marketing, Islamabad).",
        "publisher": {
          "@id": "https://mhmarketing.vercel.app/#organization"
        },
        "inLanguage": "en-US"
      },
      {
        "@type": "FAQPage",
        "@id": "https://mhmarketing.vercel.app/#faq",
        "mainEntity": FAQ_LIST.map((item) => ({
          "@type": "Question",
          "name": item.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.answer
          }
        }))
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};
