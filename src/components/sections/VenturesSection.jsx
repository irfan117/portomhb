import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  venturesCopy,
  sekarsitiProfile,
  owsProfile,
  strategyStages,
  livePartners,
} from "../../data/venturesData";

export function VenturesSection() {
  const [owsMode, setOwsMode] = useState("partner");
  const [activeStage, setActiveStage] = useState(0);
  const [activePartnerIdx, setActivePartnerIdx] = useState(0);
  const [brokenImages, setBrokenImages] = useState({});

  const currentOwsMode = owsProfile.modes.find((m) => m.id === owsMode) || owsProfile.modes[0];
  const currentStage = strategyStages[activeStage] || strategyStages[0];
  const currentPartner = livePartners[activePartnerIdx] || livePartners[0];

  const markBroken = (domain) => {
    setBrokenImages((prev) => ({ ...prev, [domain]: true }));
  };

  return (
    <section
      id="ventures"
      className="py-20 sm:py-28 border-b border-zinc-800/80 relative overflow-x-clip bg-zinc-950"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* 1. Editorial Statement (no boxes, pure hierarchy) */}
        <header className="pb-10 sm:pb-12 border-b border-zinc-800/80">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-4">
            {venturesCopy.kicker}
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-white leading-[1.08] max-w-4xl">
            {venturesCopy.headline}
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl mt-5">
            {venturesCopy.lead}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] sm:text-xs font-mono text-zinc-500">
            {venturesCopy.inlineFacts.map((fact, idx) => (
              <React.Fragment key={fact}>
                {idx > 0 && <span className="text-zinc-700">·</span>}
                <span className={idx < 3 ? "text-zinc-300" : "text-zinc-400"}>{fact}</span>
              </React.Fragment>
            ))}
          </div>
        </header>

        {/* 2. High-Contrast Diptyque: Warm Ivory Atelier (Sekarsiti) vs Obsidian Funnel (OWS) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-zinc-800/80">
          {/* LEFT: SEKARSITI (Warm Editorial Ivory Surface) */}
          <div className="lg:col-span-6 bg-[#F6F1E7] text-[#221A14] p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#D8CBB3] text-[11px] font-mono uppercase tracking-wider text-[#6D5A42]">
                <span>{sekarsitiProfile.label}</span>
                <span>{sekarsitiProfile.domain}</span>
              </div>

              <div>
                <h3
                  className="font-serif italic font-semibold text-5xl sm:text-6xl text-[#1D150F] tracking-tight leading-none"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {sekarsitiProfile.name}
                </h3>
                <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#7B603D] mt-3">
                  {sekarsitiProfile.subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-[15px] text-[#3F3328] leading-relaxed max-w-md">
                {sekarsitiProfile.summary}
              </p>

              {/* Hairline editorial list — zero boxed pills */}
              <ul className="divide-y divide-[#DFD3BD] border-y border-[#DFD3BD] text-sm text-[#2F251D]">
                {sekarsitiProfile.features.map((feat, idx) => (
                  <li key={feat} className="py-3 flex items-center justify-between gap-4">
                    <span>{feat}</span>
                    <span className="text-[11px] font-mono text-[#8A7356] shrink-0">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <a
                href={sekarsitiProfile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#1D150F] hover:bg-[#3A2916] text-[#F6F1E7] text-xs font-mono font-semibold tracking-wider uppercase transition-colors"
              >
                <span>Kunjungi {sekarsitiProfile.domain}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={sekarsitiProfile.hubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-[#6D5A42] hover:text-[#1D150F] underline underline-offset-4 transition-colors"
              >
                Hub mitra: {sekarsitiProfile.hubDomain}
              </a>
            </div>
          </div>

          {/* RIGHT: OWS (Obsidian Surface + Interactive Offer Switcher) */}
          <div className="lg:col-span-6 bg-[#0B0B0D] text-zinc-100 p-6 sm:p-10 lg:p-12 border-t lg:border-t-0 lg:border-l border-zinc-800/80 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-zinc-800 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                <span>{owsProfile.label}</span>
                <span className="text-zinc-300">{owsProfile.domain}</span>
              </div>

              <div>
                <h3 className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-none">
                  {owsProfile.name}
                </h3>
                <p className="text-xs font-mono uppercase tracking-[0.16em] text-zinc-400 mt-3">
                  {owsProfile.subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-[15px] text-zinc-400 leading-relaxed max-w-md">
                {owsProfile.summary}
              </p>

              {/* Interactive Offer Switcher: Paid vs Partnership */}
              <div className="space-y-4">
                <div className="flex border-b border-zinc-800 text-xs font-mono">
                  {owsProfile.modes.map((mode) => {
                    const active = mode.id === owsMode;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setOwsMode(mode.id)}
                        className={`relative pb-3 pr-5 text-left transition-colors cursor-pointer ${
                          active ? "text-white font-semibold" : "text-zinc-500 hover:text-zinc-300"
                        }`}
                      >
                        {mode.tab}
                        {active && (
                          <motion.span
                            layoutId="owsModeUnderline"
                            className="absolute bottom-0 left-0 right-5 h-[2px] bg-[#E9DFC9]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentOwsMode.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3 min-h-[176px]"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="text-base sm:text-lg font-bold text-white">
                        {currentOwsMode.heading}
                      </h4>
                      <span className="text-xs font-mono text-[#E9DFC9] shrink-0">
                        {currentOwsMode.value}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {currentOwsMode.description}
                    </p>
                    <ul className="space-y-1.5 pt-1 text-xs sm:text-sm text-zinc-300">
                      {currentOwsMode.terms.map((term) => (
                        <li key={term} className="flex items-start gap-2.5">
                          <span className="text-[#E9DFC9] font-mono mt-0.5">—</span>
                          <span>{term}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <a
                href={owsProfile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-zinc-600 hover:border-white text-white text-xs font-mono font-semibold tracking-wider uppercase transition-colors"
              >
                <span>Kunjungi {owsProfile.domain}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <span className="text-[11px] font-mono text-zinc-500">
                Klik tab di atas untuk lihat skema
              </span>
            </div>
          </div>
        </div>

        {/* 3. Interactive Strategy Ledger (Why rotate through a landing page?) */}
        <div className="py-12 sm:py-16 border-b border-zinc-800/80 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-4">
              Alasan di Balik Strategi
            </div>
            <div className="divide-y divide-zinc-800/80 border-y border-zinc-800/80">
              {strategyStages.map((stage, idx) => {
                const isActive = idx === activeStage;
                return (
                  <button
                    key={stage.code}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    className={`w-full py-4 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer group ${
                      isActive ? "text-white" : "text-zinc-500 hover:text-zinc-200"
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`text-xs font-mono shrink-0 ${
                          isActive ? "text-[#E9DFC9] font-bold" : "text-zinc-600"
                        }`}
                      >
                        {stage.code}
                      </span>
                      <span className="text-sm sm:text-base font-semibold truncate">
                        {stage.label}
                      </span>
                    </div>
                    <span
                      className={`text-xs font-mono transition-transform shrink-0 ${
                        isActive ? "text-[#E9DFC9] translate-x-1" : "text-zinc-700 group-hover:text-zinc-400"
                      }`}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-8 min-h-[160px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.code}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-4"
              >
                <span className="text-xs font-mono text-[#E9DFC9] tracking-widest">
                  TAHAP {currentStage.code} / 03
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
                  {currentStage.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
                  {currentStage.body}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 4. Real Live Partners Index (ruled directory + real photography preview) */}
        <div className="pt-12 sm:pt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500">
                Bukti di Lapangan
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                6 mitra yang sudah online.
              </h3>
            </div>
            <span className="text-xs font-mono text-zinc-500">
              Domain aktif di *.mltr.my.id
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Ruled Partner List */}
            <div className="lg:col-span-7 divide-y divide-zinc-800/80 border-y border-zinc-800/80">
              {livePartners.map((partner, idx) => {
                const isActive = idx === activePartnerIdx;
                const imgBroken = brokenImages[partner.domain];
                return (
                  <a
                    key={partner.domain}
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setActivePartnerIdx(idx)}
                    onFocus={() => setActivePartnerIdx(idx)}
                    className={`group py-4 flex items-center justify-between gap-4 transition-colors ${
                      isActive ? "text-white" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {/* Compact thumbnail visible on mobile/tablet where side preview hides */}
                      <div className="lg:hidden w-12 h-12 shrink-0 overflow-hidden bg-zinc-900 border border-zinc-800">
                        {!imgBroken ? (
                          <img
                            src={partner.image}
                            alt={partner.name}
                            loading="lazy"
                            onError={() => markBroken(partner.domain)}
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-xs font-mono text-zinc-500">
                            {partner.name.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                      </div>

                      <span className="hidden lg:inline text-[11px] font-mono text-zinc-600 w-6 shrink-0">
                        0{idx + 1}
                      </span>

                      <div className="min-w-0">
                        <div className="text-base sm:text-lg font-semibold tracking-tight truncate">
                          {partner.name}
                        </div>
                        <div className="text-xs text-zinc-500 truncate">
                          {partner.role} · {partner.city}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline text-xs font-mono text-zinc-500 group-hover:text-zinc-200 transition-colors">
                        {partner.domain}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-[#E9DFC9] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Desktop Live Portrait Preview */}
            <div className="hidden lg:block lg:col-span-5">
              <a
                href={currentPartner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block group relative aspect-[4/3] w-full overflow-hidden bg-zinc-900 border border-zinc-800"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentPartner.domain}
                    initial={{ opacity: 0.2, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2 }}
                    transition={{ duration: 0.28 }}
                    className="w-full h-full"
                  >
                    {!brokenImages[currentPartner.domain] ? (
                      <img
                        src={currentPartner.image}
                        alt={currentPartner.name}
                        onError={() => markBroken(currentPartner.domain)}
                        className="w-full h-full object-cover object-top filter grayscale-[25%] group-hover:grayscale-0 transition-all duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-500 font-mono text-xs">
                        {currentPartner.domain}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-lg font-bold text-white leading-tight truncate">
                      {currentPartner.name}
                    </div>
                    <div className="text-xs font-mono text-zinc-300 mt-0.5 truncate">
                      {currentPartner.role} · {currentPartner.domain}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white text-zinc-950 text-[10px] font-mono font-bold uppercase shrink-0">
                    <span>Buka</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
