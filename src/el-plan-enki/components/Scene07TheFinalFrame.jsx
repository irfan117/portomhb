import React, { useEffect, useRef } from "react";
import { RotateCcw, Home } from "lucide-react";
import { RedStamp } from "./RedStamp";
import { DaliMaskSvg } from "./DaliMaskSvg";
import { SplitHeading } from "./SplitHeading";
import { organizationProfile } from "../data/elPlanEnkiData";

export function Scene07TheFinalFrame({ setCursorState, onReopen, onReturnToPortfolio }) {
  const finaleRef = useRef(null);
  const confettiRef = useRef(null);
  const timerRef = useRef(null);
  const launchConfetti = () => {
    if (!confettiRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    confettiRef.current({
      particleCount: 90,
      spread: 65,
      startVelocity: 22,
      gravity: 0.55,
      scalar: 0.8,
      ticks: 220,
      origin: { y: 0.78 },
      colors: ["#A71920", "#E9DFC9", "#89847D"],
      shapes: ["square"],
      zIndex: 10000,
    });
  };

  useEffect(() => {
    let cancelled = false;
    let fired = false;
    const loadConfetti = async () => {
      const module = await import("canvas-confetti");
      if (cancelled) return;
      confettiRef.current = module.default.create(undefined, { resize: true, useWorker: true });
    };
    loadConfetti();
    const section = finaleRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => { cancelled = true; };
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !fired) {
        fired = true;
        timerRef.current = window.setTimeout(launchConfetti, 250);
        observer.disconnect();
      }
    }, { threshold: 0.35 });
    observer.observe(section);
    return () => {
      cancelled = true;
      observer.disconnect();
      window.clearTimeout(timerRef.current);
      if (confettiRef.current?.reset) confettiRef.current.reset();
    };
  }, []);

  const metadata = [
    { label: "SUBJECT", val: "ENKI" },
    { label: "PROJECT", val: "EL PLAN ENKI" },
    { label: "PERSONNEL", val: "01" },
    { label: "STATUS", val: "STILL OPEN" },
  ];

  return (
    <section
      id="the-final-frame"
      ref={finaleRef}
      className="relative min-h-screen w-full py-16 sm:py-24 px-4 sm:px-10 lg:px-12 bg-[#080808] text-[#E9DFC9] flex flex-col justify-between overflow-x-clip"
    >
      {/* Background Vignette & Subtle Red Radial */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#A71920]/15 via-transparent to-[#050505] pointer-events-none" />

      {/* Top Header Stamp */}
      <div className="relative z-10 max-w-6xl mx-auto w-full flex items-center justify-between text-xs font-mono text-[#89847D] pb-6 border-b border-zinc-800/80">
        <span className="uppercase tracking-widest text-[#A71920] font-bold">
          SCENE 07 // THE FINAL FRAME (SERIES FINALE)
        </span>
        <RedStamp text="EPILOGUE" rotation={-2} className="text-xs py-0.5" />
      </div>

      {/* Center Stage: The Final Confrontation */}
      <div className="relative z-10 my-auto py-12 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Final Frame Tuxedo Portrait */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-full max-w-sm aspect-[3/4] border-2 border-[#A71920]/70 bg-[#101010] rounded-lg overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_30px_rgba(167,25,32,0.3)] group">
            <img
              src={organizationProfile.photos.finalFrame}
              alt="Enki — Case Closed"
              className="w-full h-full object-cover object-top contrast-115 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 epe-scanlines pointer-events-none opacity-35" />

            <div className="absolute top-3 right-3 bg-[#101010]/85 p-2 rounded border border-[#A71920]/50">
              <DaliMaskSvg className="w-8 h-11" glow={true} />
            </div>

            <div className="absolute bottom-3 left-3 right-3 bg-[#101010]/90 backdrop-blur-md p-2.5 rounded border border-zinc-800 flex items-center justify-between text-[10px] font-mono">
              <span className="text-white font-bold">EXITING GALA // NO ARRESTS</span>
              <span className="text-[#ff3b45] font-bold">STATUS: FREE</span>
            </div>
          </div>
        </div>

        {/* Right: Finale Typography & Metadata */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          <SplitHeading
            as="h2"
            className="text-4xl sm:text-6xl lg:text-8xl epe-font-display font-black tracking-tight text-white uppercase leading-[0.88]"
          >
            CASE CLOSED. EGO STILL FINE.
          </SplitHeading>

          <p className="text-base sm:text-xl lg:text-2xl epe-font-editorial italic text-zinc-200 max-w-2xl leading-relaxed border-l-2 border-[#A71920] pl-4">
            “Identitasnya sudah ketebak sejak menit pertama. Nggak ada anggota yang resign — susah juga resign kalau semuanya ternyata aku.”
          </p>

          {/* Metadata Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full bg-[#141414] border border-zinc-800 p-4 rounded-lg shadow-xl text-left font-mono">
            {metadata.map((m, idx) => (
              <div key={idx} className="border-l border-[#A71920] pl-2.5">
                <div className="text-[10px] text-[#89847D] uppercase">{m.label}</div>
                <div className="text-xs font-bold text-white tracking-wide truncate">{m.val}</div>
              </div>
            ))}
          </div>

          {/* Final CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <button
              onClick={() => {
                if (window.__elPlanEnkiPlayClick) window.__elPlanEnkiPlayClick();
                launchConfetti();
                onReopen();
              }}
              onMouseEnter={() => setCursorState?.("enter")}
              onMouseLeave={() => setCursorState?.("default")}
              type="button"
              className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 rounded bg-[#A71920] hover:bg-[#d91c24] text-white font-mono font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-[0_4px_25px_rgba(167,25,32,0.5)] active:scale-95"
            >
              <RotateCcw className="w-4 h-4" />
              <span>ULANG DARI ATAS</span>
            </button>

            <button
              onClick={() => {
                if (window.__elPlanEnkiPlayClick) window.__elPlanEnkiPlayClick();
                onReturnToPortfolio();
              }}
              onMouseEnter={() => setCursorState?.("close")}
              onMouseLeave={() => setCursorState?.("default")}
              type="button"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded bg-[#1B1B1B] hover:bg-[#252525] border border-zinc-700 text-[#E9DFC9] hover:text-white font-mono font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 cursor-pointer active:scale-95"
            >
              <Home className="w-4 h-4 text-zinc-400" />
              <span>RETURN TO REALITY</span>
            </button>
          </div>
        </div>
      </div>

      {/* Cinematic Episode Credits Footer */}
      <div className="relative z-10 max-w-6xl mx-auto w-full pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#89847D] gap-4">
        <div>EL PLAN ENKI — A ONE-MAN PRODUCTION.</div>
        <div className="text-center sm:text-right text-zinc-500">
          STARRING: ENKI · DIRECTED BY: ENKI · APPROVED BY: ENKI
        </div>
      </div>
    </section>
  );
}
