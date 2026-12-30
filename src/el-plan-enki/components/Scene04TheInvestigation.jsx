import React, { useRef } from "react";
import { motion, useSpring, useTransform } from "motion/react";
import { AlertOctagon, Search } from "lucide-react";
import { RedStamp } from "./RedStamp";
import { investigationEvidence, crewPersonnel } from "../data/elPlanEnkiData";

const cardRotations = [-2, 1.5, -1, 2, -1.5, 1, -2.5, 1.25, -1.75];

export function Scene04TheInvestigation({ setCursorState, onSelectOperative }) {
  const boardRef = useRef(null);
  const springX = useSpring(855, { stiffness: 90, damping: 16, mass: 0.7 });
  const springY = useSpring(360, { stiffness: 90, damping: 16, mass: 0.7 });
  const paths = [
    useTransform([springX, springY], ([x, y]) => `M 115 115 Q ${x} ${y} 855 360`),
    useTransform([springX, springY], ([x, y]) => `M 350 115 Q ${x} ${y} 855 360`),
    useTransform([springX, springY], ([x, y]) => `M 585 115 Q ${x} ${y} 855 360`),
    useTransform([springX, springY], ([x, y]) => `M 115 365 Q ${x} ${y} 855 360`),
    useTransform([springX, springY], ([x, y]) => `M 350 365 Q ${x} ${y} 855 360`),
    useTransform([springX, springY], ([x, y]) => `M 585 365 Q ${x} ${y} 855 360`),
    useTransform([springX, springY], ([x, y]) => `M 115 615 Q ${x} ${y} 855 360`),
    useTransform([springX, springY], ([x, y]) => `M 350 615 Q ${x} ${y} 855 360`),
    useTransform([springX, springY], ([x, y]) => `M 585 615 Q ${x} ${y} 855 360`),
  ];

  const moveEvidenceStrings = (event) => {
    if (!window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches || !boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    springX.set(((event.clientX - rect.left) / rect.width) * 1000);
    springY.set(((event.clientY - rect.top) / rect.height) * 760);
  };

  const releaseEvidenceStrings = () => {
    springX.set(855);
    springY.set(360);
  };

  return (
    <section id="the-investigation" className="relative min-h-screen w-full py-16 sm:py-24 px-4 sm:px-10 bg-[#E9DFC9] text-[#1B1B1B] overflow-x-clip border-b-4 border-[#A71920]">
      <div className="absolute inset-0 bg-[radial-gradient(#c9b99a_1px,transparent_1px)] [background-size:13px_13px] opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#897e68]">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono tracking-widest text-[#A71920] uppercase font-bold mb-3">
              <Search className="w-3.5 h-3.5" />
              <span>POLICE EVIDENCE ROOM // WALL 09-A</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-7xl font-display font-black tracking-tight text-[#101010] uppercase">
              {investigationEvidence.headline}
            </h2>
          </div>
          <p className="text-base sm:text-lg font-editorial italic text-[#3B3A36] leading-relaxed max-w-xl">
            “{investigationEvidence.narrativeLead}”
          </p>
        </header>

        <div className="mb-4 flex items-center justify-between gap-3 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#50483b]">
          <span>UNITED POLICE TASK FORCE · EVIDENCE BOARD</span>
          <span>09 PERSONS OF INTEREST · 1 PRIMARY SUBJECT</span>
        </div>

        <div
          ref={boardRef}
          onPointerMove={moveEvidenceStrings}
          onPointerLeave={releaseEvidenceStrings}
          className="relative border-[8px] sm:border-[12px] border-[#49362a] bg-[#b9a982] p-4 sm:p-7 shadow-[0_18px_55px_rgba(41,30,18,.35)]"
        >
          <div className="absolute inset-2 border border-[#e4d6b5]/35 pointer-events-none" />
          <div className="absolute top-1 left-1 w-2 h-2 rounded-full bg-[#d5c4a0] shadow-[0_1px_2px_#302216]" />
          <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#d5c4a0] shadow-[0_1px_2px_#302216]" />
          <div className="absolute bottom-1 left-1 w-2 h-2 rounded-full bg-[#d5c4a0] shadow-[0_1px_2px_#302216]" />
          <div className="absolute bottom-1 right-1 w-2 h-2 rounded-full bg-[#d5c4a0] shadow-[0_1px_2px_#302216]" />

          <svg viewBox="0 0 1000 760" preserveAspectRatio="none" aria-hidden="true" className="epe-suspect-strings hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0">
            {paths.map((path, index) => (
              <motion.path
                key={index}
                d={path}
                stroke="#8f1720"
                strokeWidth="3"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, delay: index * 0.06 }}
              />
            ))}
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,2.2fr)_minmax(250px,.9fr)] gap-8 items-center lg:min-h-[680px]">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 sm:gap-x-7 gap-y-6 sm:gap-y-8">
              {crewPersonnel.map((person, index) => (
                <motion.button
                  key={person.code}
                  type="button"
                  whileHover={{ scale: 1.045, rotate: 0, y: -3 }}
                  style={{ rotate: cardRotations[index] }}
                  onClick={() => onSelectOperative?.(person)}
                  onMouseEnter={() => setCursorState?.("evidence")}
                  onMouseLeave={() => setCursorState?.("default")}
                  className="relative bg-[#f5efdf] p-2 pb-3 text-left shadow-[2px_5px_10px_rgba(37,28,18,.4)] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#A71920]"
                >
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 epe-pin z-20" />
                  <span className="absolute top-1.5 left-1.5 px-1 py-0.5 bg-[#101010]/85 text-white text-[8px] font-mono tracking-wider z-10">
                    POI-{person.code}
                  </span>
                  <span className="block aspect-[4/3] overflow-hidden bg-[#302a23]">
                    <img src={person.photo} alt={`Bukti foto ${person.codename}`} className="w-full h-full object-cover grayscale contrast-125" />
                  </span>
                  <span className="mt-2 flex items-center justify-between gap-1 font-mono text-[9px] sm:text-[10px] uppercase text-[#241f19]">
                    <span className="font-bold truncate">{person.codename}</span>
                    <span className="text-[#8b1a20]">{person.code}/09</span>
                  </span>
                  <span className="mt-1 block font-editorial italic text-[11px] sm:text-xs text-[#554c3e] truncate">
                    {person.titleRole}
                  </span>
                </motion.button>
              ))}
            </div>

            <aside className="relative bg-[#eee3c9] p-4 sm:p-5 shadow-[3px_7px_14px_rgba(37,28,18,.38)] rotate-[.6deg]">
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 epe-pin z-20" />
              <div className="flex items-center justify-between border-b border-[#9d9077] pb-2 mb-3 font-mono text-[9px] uppercase tracking-widest text-[#665b48]">
                <span>PRIMARY SUBJECT</span><span>FILE 00</span>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden border border-[#72644f] bg-[#251f19]">
                <img src="/el-plan-enki/personnel/founder.jpg" alt="Foto subjek utama, Enki" className="w-full h-full object-cover object-top grayscale contrast-125" />
                <span className="absolute bottom-2 left-2 bg-[#101010]/85 px-2 py-1 font-mono text-[9px] text-[#eee3c9]">ENKI // CHAIRMAN</span>
              </div>
              <div className="mt-4 flex justify-center">
                <RedStamp text="IDENTICAL DNA" subtext="09 MATCHES // 1 SUBJECT" variant="verified" rotation={-3} className="text-sm sm:text-base" />
              </div>
              <p className="mt-4 font-editorial text-base sm:text-lg italic leading-snug text-[#28231c]">
                “{investigationEvidence.finalDeduction}”
              </p>
              <div className="mt-4 border-t border-[#9d9077] pt-3 grid grid-cols-2 gap-2 font-mono text-[9px] uppercase tracking-wide text-[#5f5545]">
                <span>Fingerprint: MATCH</span><span className="text-right">DNA: 100%</span>
                <span>Account: SAME</span><span className="text-right">Status: SOLVED</span>
              </div>
            </aside>
          </div>

          <div className="relative z-10 mt-5 flex flex-wrap justify-between gap-2 border-t border-[#74654c]/70 pt-3 font-mono text-[9px] uppercase tracking-wider text-[#514735]">
            <span>FIELD NOTE: {investigationEvidence.narrativePunchline}</span>
            <span>CLICK ANY PHOTOGRAPH TO INSPECT THE SUBJECT</span>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#6a5d47]">
          <AlertOctagon className="w-3.5 h-3.5 text-[#A71920] shrink-0" />
          <span>Kesimpulannya cukup jelas: cuma ganti baju, bukan ganti orang.</span>
        </div>
      </div>
    </section>
  );
}
