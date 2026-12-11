import React from "react";
import Image from "next/image";
import { ArrowUpRight, Globe, Code2, Check } from "lucide-react";
import { WEB_PROJECTS_LIST } from "../data/portfolioData";
import { ScrollReveal } from "./ScrollReveal";

export const WebProjectsSection: React.FC = () => {
  return (
    <section
      id="web-projects"
      aria-label="Web Development Projects — Live Products I Built"
      className="py-14 sm:py-20 lg:py-24 relative overflow-hidden w-full scroll-mt-24"
    >
      {/* Subtle Blue & Gold Ambient Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[520px] bg-[radial-gradient(circle,rgba(56,189,248,0.14)_0%,rgba(212,175,55,0.12)_50%,transparent_75%)] blur-3xl pointer-events-none -z-10" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 relative z-10 w-full">
        {/* Section Header */}
        <ScrollReveal delay={0} className="text-center max-w-4xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-gradient-to-r from-[#38BDF8]/20 via-[#D4AF37]/25 to-[#8F6A2A]/25 border-2 border-[#D4AF37]/80 shadow-[0_0_24px_rgba(212,175,55,0.35)] mb-4 backdrop-blur-md">
            <Code2 className="w-4 h-4 text-[#38BDF8]" />
            <span className="text-xs sm:text-sm font-black tracking-[0.2em] metallic-gold-text uppercase">
              WEB PROJECTS
            </span>
            <span className="text-white/30">|</span>
            <span className="text-xs text-slate-200 font-bold tracking-wider uppercase">
              Live Products &amp; Websites
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-tight text-white">
            Web Development Projects —{" "}
            <span className="metallic-gold-heading">
              Live Products I Built
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-2xl mx-auto font-medium">
            Production websites and online tools built with modern web technologies, optimised for mobile speed, usability, and Google search.
          </p>
        </ScrollReveal>

        {/* 2x2 Grid of 4 Live Web Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {WEB_PROJECTS_LIST.map((project) => (
            <article
              key={project.id}
              className="w-full rounded-[24px] p-[2px] bg-gradient-to-b from-[#FFF4C2]/70 via-[#D4AF37]/50 to-[#38BDF8]/45 shadow-[0_14px_38px_rgba(2,6,18,0.9),0_0_20px_rgba(212,175,55,0.18)] hover:shadow-[0_20px_50px_rgba(2,6,18,0.98),0_0_38px_rgba(212,175,55,0.4)] hover:-translate-y-1.5 transition-all duration-300 group flex flex-col"
            >
              <div className="w-full h-full rounded-[22px] bg-gradient-to-b from-[#091A3E] via-[#05112B] to-[#020718] p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
                <div>
                  {/* Screenshot Preview Area */}
                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border-2 border-[#D4AF37]/40 bg-[#020612] mb-5 group-hover:border-[#FFF4C2] transition-colors shadow-lg">
                    <Image
                      src={project.imageFilename}
                      alt={project.imageAlt}
                      width={960}
                      height={600}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#03091E]/85 to-transparent pointer-events-none" />

                    {/* Top Overlay Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#020614]/90 border border-emerald-500/50 text-[10px] font-bold text-emerald-300 backdrop-blur-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>LIVE PRODUCT</span>
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#020614]/90 border border-[#D4AF37]/50 text-[11px] font-mono font-bold text-[#FFF4C2] backdrop-blur-md">
                        {project.number}
                      </span>
                    </div>

                    {/* Bottom URL Pill */}
                    <div className="absolute bottom-2.5 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#020614]/90 border border-white/15 text-[11px] font-mono text-slate-200 backdrop-blur-md">
                      <Globe className="w-3 h-3 text-[#38BDF8] shrink-0" />
                      <span className="truncate max-w-[220px] sm:max-w-xs">{project.displayUrl}</span>
                    </div>
                  </div>

                  {/* Project Title & Subtitle */}
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#38BDF8] mb-1">
                    {project.subtitle}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight metallic-gold-heading mb-2.5">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Factual Highlights */}
                  <ul className="space-y-1.5 mb-5 pt-3 border-t border-white/10">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack & Live Link Button */}
                <div className="pt-4 border-t border-[#D4AF37]/25 space-y-4">
                  <div className="flex flex-wrap gap-1.5" aria-label="Technologies used">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-[#040C22] border border-[#D4AF37]/35 text-[11px] font-bold text-[#FFF4C2]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title} live website`}
                    className="w-full metallic-gold-button py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 min-h-[44px] shadow-md group/btn cursor-pointer"
                  >
                    <Globe className="w-4 h-4 text-[#03091B]" />
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="w-4 h-4 text-[#03091B] transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
