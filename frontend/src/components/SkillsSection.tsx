import React from "react";
import { Megaphone, Code2, Palette, CheckCircle2 } from "lucide-react";
import { SKILLS_GROUPS } from "../data/portfolioData";
import { ScrollReveal } from "./ScrollReveal";

export const SkillsSection: React.FC = () => {
  const getGroupIcon = (icon: "marketing" | "development" | "creative") => {
    switch (icon) {
      case "marketing":
        return <Megaphone className="w-5 h-5 text-[#F3CF7A]" />;
      case "development":
        return <Code2 className="w-5 h-5 text-[#38BDF8]" />;
      case "creative":
        return <Palette className="w-5 h-5 text-[#FFF4C2]" />;
    }
  };

  return (
    <section
      id="skills"
      aria-label="Skills and Tools"
      className="py-14 sm:py-20 lg:py-24 relative overflow-hidden w-full scroll-mt-24"
    >
      {/* Subtle Ambient Lighting */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(212,175,55,0.1)_0%,rgba(30,64,175,0.14)_50%,transparent_75%)] blur-3xl pointer-events-none -z-10" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 relative z-10 w-full">
        {/* Section Header */}
        <ScrollReveal delay={0} className="text-center max-w-4xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-[#050D20]/90 border border-[#D4AF37]/40 mb-4 backdrop-blur-md shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
            <span className="text-xs sm:text-sm font-black tracking-[0.2em] metallic-gold-text uppercase">
              SKILLS &amp; TOOLS
            </span>
            <span className="text-white/25">|</span>
            <span className="text-xs text-slate-300 font-semibold tracking-wider uppercase">
              Marketing • Development • Creative
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-tight text-white">
            Core Skills &amp;{" "}
            <span className="metallic-gold-heading">
              Production Stack
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            The advertising platforms, web technologies, and creative tools I use to grow brands and ship live products.
          </p>
        </ScrollReveal>

        {/* 3 Grouped Skill Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7">
          {SKILLS_GROUPS.map((group) => (
            <div
              key={group.id}
              className="glass-blue-panel glass-blue-panel-hover rounded-3xl p-6 sm:p-8 border border-[#D4AF37]/35 relative overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#F3CF7A]/70 to-transparent" />

              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#040C22] border border-[#D4AF37]/40 flex items-center justify-center shrink-0 shadow-md">
                    {getGroupIcon(group.icon)}
                  </div>
                  <div>
                    <h3 className="text-xl font-black metallic-gold-heading">
                      {group.title}
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#040C22] border border-[#D4AF37]/30 text-xs sm:text-[13px] font-semibold text-slate-100 hover:border-[#F3CF7A] transition-colors"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
