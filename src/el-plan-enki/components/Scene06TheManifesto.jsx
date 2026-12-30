import React, { useState } from "react";
import { motion } from "motion/react";
import { Quote } from "lucide-react";
import { manifestoQuotes } from "../data/elPlanEnkiData";
import { SplitHeading } from "./SplitHeading";

export function Scene06TheManifesto({ setCursorState }) {
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);

  const heroQuote = manifestoQuotes[activeQuoteIndex];

  return (
    <section
      id="the-manifesto"
      className="relative min-h-screen w-full py-16 sm:py-24 px-4 sm:px-10 lg:px-12 bg-[#0C0C0C] text-[#E9DFC9] border-b border-[#A71920]/40 overflow-x-clip"
    >
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#A71920]/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Pre-title */}
        <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-[#A71920] uppercase font-bold mb-4">
          <span className="w-8 h-[2px] bg-[#A71920]" />
          <span>SCENE 06 // THE MANIFESTO OF THE ONE-MAN SYNDICATE</span>
        </div>

        <SplitHeading
          as="h2"
          className="text-3xl sm:text-5xl lg:text-6xl epe-font-display uppercase tracking-tight text-white mb-8 sm:mb-10"
        >
          CATATAN KECIL TANPA BANYAK DRAMA
        </SplitHeading>

        {/* Monumental Hero Quote Box */}
        <div className="relative bg-[#141414] border-2 border-[#A71920]/60 rounded-xl p-5 sm:p-10 lg:p-14 shadow-2xl mb-10 sm:mb-14 overflow-hidden">
          <div className="flex items-center justify-between gap-2 text-[10px] sm:text-xs font-mono text-[#89847D] border-b border-zinc-800 pb-3 sm:pb-4 mb-6 sm:mb-8">
            <span className="text-[#A71920] font-bold uppercase tracking-widest truncate">
              ENTRY #{String(activeQuoteIndex + 1).padStart(2, "0")} // {heroQuote.category}
            </span>
            <Quote className="w-5 h-5 sm:w-6 sm:h-6 text-[#A71920]/50 shrink-0" />
          </div>

          {/* Huge Main Quote */}
          <motion.div
            key={activeQuoteIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <blockquote className="text-2xl sm:text-4xl lg:text-5xl epe-font-editorial font-bold italic text-white tracking-tight leading-[1.2]">
              “{heroQuote.quote}”
            </blockquote>

            <div className="pt-4 sm:pt-6 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-sm font-mono text-[#ff3b45] font-bold">
              <span>— {heroQuote.attribution}</span>
              <span className="text-zinc-600 font-normal">EL PLAN ENKI</span>
            </div>
          </motion.div>
        </div>

        {/* Secondary Quotes Grid / Interactive Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {manifestoQuotes.map((q, idx) => {
            const isActive = activeQuoteIndex === idx;
            return (
              <button
                key={idx}
                onClick={() => {
                  setActiveQuoteIndex(idx);
                  if (window.__elPlanEnkiPlayClick) window.__elPlanEnkiPlayClick();
                }}
                onMouseEnter={() => setCursorState?.("inspect")}
                onMouseLeave={() => setCursorState?.("default")}
                type="button"
                className={`p-5 rounded-lg text-left transition-all duration-200 border cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? "bg-[#1B1B1B] border-[#A71920] shadow-[0_0_20px_rgba(167,25,32,0.3)]"
                    : "bg-[#141414] border-zinc-800/80 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#A71920] font-bold mb-2">
                    {q.category}
                  </div>
                  <p className="epe-font-editorial text-lg italic line-clamp-3 text-white">
                    “{q.quote}”
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-800/80 text-[10px] font-mono text-zinc-500 truncate">
                  {q.attribution}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
