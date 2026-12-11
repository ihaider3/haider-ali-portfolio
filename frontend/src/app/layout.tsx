import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SkipLink } from "@/components/SkipLink";
import { StructuredData } from "@/components/StructuredData";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { CinematicBackground } from "@/components/CinematicBackground";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap"
});

export const viewport: Viewport = {
  themeColor: "#020612",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover"
};

export const metadata: Metadata = {
  title: {
    default: "Haider Ali | Digital Marketing & Web Development | MH Marketing",
    template: "%s | MH Marketing"
  },
  description:
    "Haider Ali (MH Marketing, Islamabad) — Digital Marketing expert (5+ years: Meta Ads, Google Ads, SEO, Social Media Management, Lead Generation) & Web Developer (1 year: Next.js, TypeScript, business websites & custom web tools) serving Pakistan, UK, USA, UAE & Saudi Arabia.",
  keywords: [
    "Haider Ali",
    "MH Marketing",
    "Digital Marketing and Web Development",
    "Digital Marketing Expert Islamabad",
    "Web Developer Islamabad",
    "Next.js Developer Pakistan",
    "Meta Ads Specialist",
    "Google Ads Expert",
    "SEO Expert Pakistan",
    "Social Media Management Pakistan",
    "Business Website Development",
    "Custom Web Tools and Calculators",
    "CalculationHub",
    "Easy Invoice Tools",
    "Lead Generation Specialist"
  ],
  authors: [{ name: "Haider Ali", url: "https://mhmarketing.vercel.app/" }],
  creator: "Haider Ali",
  publisher: "MH Marketing",
  applicationName: "MH Marketing Portfolio",
  generator: "Next.js",
  category: "Digital Marketing & Web Development",
  formatDetection: {
    email: false,
    address: false,
    telephone: false
  },
  metadataBase: new URL("https://mhmarketing.vercel.app"),
  alternates: {
    canonical: "https://mhmarketing.vercel.app/",
    languages: {
      "en-US": "https://mhmarketing.vercel.app/",
      "ur-PK": "https://mhmarketing.vercel.app/"
    }
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  openGraph: {
    title: "Haider Ali | Digital Marketing & Web Development | MH Marketing",
    description:
      "Digital Marketing (5+ years) & Web Development (1 year) by Haider Ali — MH Marketing, Islamabad. Meta Ads, Google Ads, SEO, business websites & live web tools across Pakistan, UK, USA, UAE & Saudi Arabia.",
    url: "https://mhmarketing.vercel.app/",
    siteName: "MH Marketing",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://mhmarketing.vercel.app/images/og-logo.png?v=logo-v5",
        secureUrl: "https://mhmarketing.vercel.app/images/og-logo.png?v=logo-v5",
        width: 1200,
        height: 630,
        alt: "MH Marketing — Haider Ali Digital Marketing & Web Development",
        type: "image/png"
      },
      {
        url: "https://mhmarketing.vercel.app/images/logo/og-logo-square.png?v=logo-v5",
        secureUrl: "https://mhmarketing.vercel.app/images/logo/og-logo-square.png?v=logo-v5",
        width: 800,
        height: 800,
        alt: "MH Marketing Official Logo",
        type: "image/png"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Haider Ali | Digital Marketing & Web Development | MH Marketing",
    description:
      "Digital Marketing (5+ years) & Web Development (1 year) by Haider Ali — MH Marketing, Islamabad. Websites, web tools, Meta Ads, Google Ads & SEO.",
    images: ["https://mhmarketing.vercel.app/images/og-logo.png?v=logo-v5"],
    creator: "@mhmarketingglobal"
  },
  icons: {
    icon: [
      { url: "/images/logo/mh-marketing-32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/logo/mh-marketing-192.png", sizes: "192x192", type: "image/png" },
      { url: "/images/logo/mh-marketing-512.png", sizes: "512x512", type: "image/png" }
    ],
    shortcut: "/images/logo/mh-marketing-192.png",
    apple: "/images/logo/mh-marketing-192.png"
  },
  other: {
    "geo.region": "PK-IS",
    "geo.placename": "Islamabad",
    "geo.position": "33.6844;73.0479",
    "ICBM": "33.6844, 73.0479"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} scroll-smooth dark`}>
      <head>
        <StructuredData />
        <meta property="og:image" content="https://mhmarketing.vercel.app/images/og-logo.png?v=logo-v5" />
        <meta property="og:image:secure_url" content="https://mhmarketing.vercel.app/images/og-logo.png?v=logo-v5" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <link rel="image_src" href="https://mhmarketing.vercel.app/images/og-logo.png?v=logo-v5" />
        <link rel="icon" href="/images/logo/mh-marketing-32.png" type="image/png" />
        <link rel="apple-touch-icon" href="/images/logo/mh-marketing-192.png" />
      </head>
      <body
        className="font-sans bg-[#020612] text-white selection:bg-[#D4AF37]/35 selection:text-white min-h-screen flex flex-col antialiased relative"
        suppressHydrationWarning
        data-gramm="false"
        data-gramm_editor="false"
        data-enable-grammarly="false"
      >
        <CinematicBackground />
        <SkipLink />
        <Header />
        <div id="main-content" className="flex-1 w-full relative z-10">
          {children}
        </div>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
