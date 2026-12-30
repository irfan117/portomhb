import React, { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "motion/react";
import { AlertOctagon, Search } from "lucide-react";
import { RedStamp } from "./RedStamp";
import { investigationEvidence, crewPersonnel } from "../data/elPlanEnkiData";

const cardRotations = [-2, 1.5, -1, 2, -1.5, 1, -2.5, 1.25, -1.75];

// Subtle cross-links referencing matching evidence notes between POIs (by index)
const CROSS_LINKS = [
  { from: 0, to: 2, sag: 18 }, // Berlin <-> Río (fingerprint match)
  { from: 1, to: 8, sag: 22 }, // Tokyo <-> The Professor (camera match)
  { from: 4, to: 5, sag: 14 }, // Denver <-> Helsinki (atrium biometric)
];

function buildSagPath(a, b, sag = 16) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2 + sag;
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}

export function Scene04TheInvestigation({ setCursorState, onSelectOperative }) {
  const boardRef = useRef(null);
  const pinRefs = useRef([]);
  const subjectPinRef = useRef(null);

  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [boardSize, setBoardSize] = useState({ width: 1000, height: 760 });
  const [threadPaths, setThreadPaths] = useState({ main: [], cross: [] });

  const recomputeThreads = useCallback(() => {
    const boardEl = boardRef.current;
    const subjectPinEl = subjectPinRef.current;
    if (!boardEl || !subjectPinEl) return;

    const boardRect = boardEl.getBoundingClientRect();
    if (boardRect.width === 0 || boardRect.height === 0) return;

    const toBoardCoords = (el) => {
      const r = el.getBoundingClientRect();
      return {
        x: r.left - boardRect.left + r.width / 2,
        y: r.top - boardRect.top + r.height / 2,
      };
    };

    const target = toBoardCoords(subjectPinEl);
    const pinPoints = pinRefs.current.map((el) => (el ? toBoardCoords(el) : null));

    const main = pinPoints.map((pt, idx) => {
      if (!pt) return null;
      const sag = 12 + (idx % 3) * 8;
      return buildSagPath(pt, target, sag);
    });

    const cross = CROSS_LINKS.map((link) => {
      const a = pinPoints[link.from];
      const b = pinPoints[link.to];
      if (!a || !b) return null;
      return {
        ...link,
        d: buildSagPath(a, b, link.sag),
      };
    }).filter(Boolean);

    setBoardSize({ width: boardRect.width, height: boardRect.height });
    setThreadPaths({ main, cross });
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(recomputeThreads);
    const observer = new ResizeObserver(() => recomputeThreads());
    if (boardRef.current) observer.observe(boardRef.current);
    window.addEventListener("resize", recomputeThreads);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", recomputeThreads);
    };
  }, [recomputeThreads]);

  return (
    <section
      id="the-investigation"
      className="relative min-h-screen w-full py-16 sm:py-24 px-4 sm:px-10 bg-[#E9DFC9] text-[#1B1B1B] overflow-x-clip border-b-4 border-[#A71920]"
    >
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

        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#50483b]">
          <span>CASE BOARD · 09 PERSONS OF INTEREST</span>
          <span>1 PRIMARY SUBJECT</span>
        </div>

        <div
          ref={boardRef}
          className="relative border-[8px] sm:border-[12px] border-[#49362a] bg-[#b9a982] p-4 sm:p-7 shadow-[0_18px_55px_rgba(41,30,18,.35)]"
        >
          <div className="absolute inset-2 border border-[#e4d6b5]/35 pointer-events-none" />
          <div className="absolute top-1 left-1 w-2 h-2 rounded-full bg-[#d5c4a0] shadow-[0_1px_2px_#302216]" />
          <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#d5c4a0] shadow-[0_1px_2px_#302216]" />
          <div className="absolute bottom-1 left-1 w-2 h-2 rounded-full bg-[#d5c4a0] shadow-[0_1px_2px_#302216]" />
          <div className="absolute bottom-1 right-1 w-2 h-2 rounded-full bg-[#d5c4a0] shadow-[0_1px_2px_#302216]" />

          {/* Realistic static pushpin-to-pushpin red threads (desktop/tablet) */}
          <svg
            viewBox={`0 0 ${boardSize.width} ${boardSize.height}`}
            aria-hidden="true"
            className="epe-suspect-strings hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-20"
          >
            {/* Cross-links between matching evidence items */}
            {threadPaths.cross.map((link, idx) => {
              const isRelated = hoveredIdx === link.from || hoveredIdx === link.to;
              const isDimmed = hoveredIdx !== null && !isRelated;
              return (
                <path
                  key={`cross-${idx}`}
                  d={link.d}
                  stroke={isRelated ? "#c41e28" : "#7d1d24"}
                  strokeWidth={isRelated ? 2.2 : 1.25}
                  strokeDasharray="6 4"
                  fill="none"
                  opacity={isDimmed ? 0.16 : isRelated ? 0.95 : 0.48}
                  className="transition-opacity duration-200"
                />
              );
            })}

            {/* Direct red strings anchored from each suspect pushpin to the primary subject pin */}
            {threadPaths.main.map((d, index) => {
              if (!d) return null;
              const isActive = hoveredIdx === index;
              const isDimmed = hoveredIdx !== null && !isActive;
              return (
                <motion.path
                  key={`main-${index}`}
                  d={d}
                  stroke={isActive ? "#c91f2a" : "#8f1720"}
                  strokeWidth={isActive ? 2.8 : 1.75}
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0.8 }}
                  whileInView={{ pathLength: 1, opacity: 0.82 }}
                  animate={{
                    opacity: isDimmed ? 0.2 : isActive ? 1 : 0.8,
                    strokeWidth: isActive ? 2.8 : 1.75,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    pathLength: { duration: 0.6, delay: index * 0.05 },
                    opacity: { duration: 0.18 },
                  }}
                />
              );
            })}
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,2.2fr)_minmax(250px,.9fr)] gap-8 items-center lg:min-h-[680px]">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 sm:gap-x-7 gap-y-6 sm:gap-y-8">
              {crewPersonnel.map((person, index) => {
                const isActive = hoveredIdx === index;
                return (
                  <motion.button
                    key={person.code}
                    type="button"
                    whileHover={{ y: -3 }}
                    style={{ rotate: cardRotations[index] }}
                    onClick={() => onSelectOperative?.(person)}
                    onMouseEnter={() => {
                      setHoveredIdx(index);
                      setCursorState?.("evidence");
                    }}
                    onMouseLeave={() => {
                      setHoveredIdx(null);
                      setCursorState?.("default");
                    }}
                    onFocus={() => setHoveredIdx(index)}
                    onBlur={() => setHoveredIdx(null)}
                    className={`relative bg-[#f5efdf] p-2 pb-3 text-left shadow-[2px_5px_10px_rgba(37,28,18,.4)] cursor-pointer transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#A71920] ${
                      isActive ? "ring-2 ring-[#A71920] shadow-[4px_10px_22px_rgba(37,28,18,.5)]" : ""
                    }`}
                  >
                    <span
                      ref={(el) => {
                        pinRefs.current[index] = el;
                      }}
                      className="absolute -top-2 left-1/2 -translate-x-1/2 epe-pin z-30"
                    />
                    <span className="absolute top-1.5 left-1.5 px-1 py-0.5 bg-[#101010]/85 text-white text-[8px] font-mono tracking-wider z-10">
                      POI-{person.code}
                    </span>
                    <span className="block aspect-[4/3] overflow-hidden bg-[#302a23]">
                      <img
                        src={person.photo}
                        alt={`Bukti foto ${person.codename}`}
                        className="w-full h-full object-cover grayscale contrast-125"
                      />
                    </span>
                    <span className="mt-2 flex items-center justify-between gap-1 font-mono text-[9px] sm:text-[10px] uppercase text-[#241f19]">
                      <span className="font-bold truncate">{person.codename}</span>
                      <span className="text-[#8b1a20]">{person.code}/09</span>
                    </span>
                    <span className="mt-1 block font-editorial italic text-[11px] sm:text-xs text-[#554c3e] truncate">
                      {person.titleRole}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <aside className="relative bg-[#eee3c9] p-4 sm:p-5 shadow-[3px_7px_14px_rgba(37,28,18,.38)] rotate-[.6deg]">
              <span
                ref={subjectPinRef}
                className="absolute -top-2 left-1/2 -translate-x-1/2 epe-pin z-30"
              />
              <div className="flex items-center justify-between border-b border-[#9d9077] pb-2 mb-3 font-mono text-[9px] uppercase tracking-widest text-[#665b48]">
                <span>PRIMARY SUBJECT</span>
                <span>FILE 00</span>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden border border-[#72644f] bg-[#251f19]">
                <img
                  src="/el-plan-enki/personnel/founder.jpg"
                  alt="Foto subjek utama, Enki"
                  className="w-full h-full object-cover object-top grayscale contrast-125"
                />
                <span className="absolute bottom-2 left-2 bg-[#101010]/85 px-2 py-1 font-mono text-[9px] text-[#eee3c9]">
                  ENKI // SUBJECT 00
                </span>
              </div>
              <div className="mt-4 flex justify-center">
                <RedStamp
                  text="IDENTICAL DNA"
                  subtext="09 MATCHES // 1 SUBJECT"
                  variant="verified"
                  rotation={-3}
                  className="text-sm sm:text-base"
                />
              </div>
              <p className="mt-4 font-editorial text-base sm:text-lg italic leading-snug text-[#28231c]">
                “{investigationEvidence.finalDeduction}”
              </p>
              <div className="mt-4 border-t border-[#9d9077] pt-3 grid grid-cols-2 gap-2 font-mono text-[9px] uppercase tracking-wide text-[#5f5545]">
                <span>Fingerprint: MATCH</span>
                <span className="text-right">DNA: 100%</span>
                <span>Account: SAME</span>
                <span className="text-right">Status: SOLVED</span>
              </div>
            </aside>
          </div>

          <div className="relative z-10 mt-5 flex flex-wrap justify-between gap-2 border-t border-[#74654c]/70 pt-3 font-mono text-[9px] uppercase tracking-wider text-[#514735]">
            <span>NOTE: {investigationEvidence.narrativePunchline}</span>
            <span>CLICK ANY PHOTOGRAPH TO INSPECT</span>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#6a5d47]">
          <AlertOctagon className="w-3.5 h-3.5 text-[#A71920] shrink-0" />
          <span>Hover any suspect card to trace the linked evidence thread.</span>
        </div>
      </div>
    </section>
  );
}
