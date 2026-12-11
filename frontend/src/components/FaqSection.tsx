"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_LIST } from "../data/portfolioData";
import { ScrollReveal } from "./ScrollReveal";

export const FaqSection: React.FC = () => {
  const [openIds, setOpenIds] = useState<string[]>(["faq-01", "faq-02"]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="py-14 sm:py-20 lg:py-24 relative overflow-hidden w-full scroll-mt-24"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[420px] bg-[radial-gradient(circle,rgba(212,175,55,0.08)_0%,rgba(30,64,175,0.12)_50%,transparent_75%)] blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-8 relative z-10 w-full">
        {/* Section Header */}
        <ScrollReveal delay={0} className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-[#050D20]/90 border border-[#D4AF37]/40 mb-4 backdrop-blur-md shadow-sm">
            <HelpCircle className="w-4 h-4 text-[#F3CF7A]" />
            <span className="text-xs sm:text-sm font-black tracking-[0.2em] metallic-gold-text uppercase">
              FAQ
            </span>
            <span className="text-white/25">|</span>
            <span className="text-xs text-slate-300 font-semibold tracking-wider uppercase">
              Common Questions
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight leading-tight text-white">
            Frequently Asked{" "}
            <span className="metallic-gold-heading">Questions</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Quick answers about combining digital marketing campaigns with custom websites and web tools.
          </p>
        </ScrollReveal>

        {/* Accessible FAQ List */}
        <div className="space-y-3.5">
          {FAQ_LIST.map((item) => {
            const isOpen = openIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="glass-blue-panel rounded-2xl border border-[#D4AF37]/30 overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  className="w-full px-5 py-4 sm:px-6 sm:py-5 text-left flex items-center justify-between gap-4 min-h-[56px] cursor-pointer hover:bg-white/[0.03] transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
                    <span className="self-start sm:self-auto text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#040C22] border border-[#D4AF37]/40 text-[#38BDF8] shrink-0">
                      {item.category}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-white">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#F3CF7A] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`${item.id}-panel`}
                    className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1 border-t border-white/10 text-xs sm:text-sm text-slate-200 leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
