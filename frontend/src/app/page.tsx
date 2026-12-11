import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { WebProjectsSection } from "@/components/WebProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { CertificatesSection } from "@/components/CertificatesSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="w-full relative flex flex-col">
      {/* 01 — HERO: Meet Haider Ali */}
      <HeroSection />

      {/* 02 — ABOUT: Digital Marketing + Web Development & Education */}
      <AboutSection />

      {/* 03 — SERVICES: Digital Marketing & Web Development Services */}
      <ServicesSection />

      {/* 04 — MARKETING PROJECTS: 10 Managed Brands */}
      <ProjectShowcase />

      {/* 05 — WEB DEVELOPMENT PROJECTS: Live Products Built */}
      <WebProjectsSection />

      {/* 06 — SKILLS & TOOLS: Marketing, Development & Creative */}
      <SkillsSection />

      {/* 07 — CERTIFICATES: Verified Credentials */}
      <CertificatesSection />

      {/* 08 — SOCIAL PROOF: Real Facebook Feedback & Reviews */}
      <ReviewsSection />

      {/* 09 — FAQ: Frequently Asked Questions */}
      <FaqSection />

      {/* 10 — CONTACT: Start a Project & Direct Channels */}
      <ContactSection />
    </main>
  );
}
