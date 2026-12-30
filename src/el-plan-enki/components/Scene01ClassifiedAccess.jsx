import React from "react";
import { ArrowDown, Users, Crosshair } from "lucide-react";
import { DaliMaskSvg } from "./DaliMaskSvg";
import { RedStamp } from "./RedStamp";
import { TextDecryptor } from "./TextDecryptor";
import { organizationProfile } from "../data/elPlanEnkiData";

export function Scene01ClassifiedAccess({ setCursorState, onExploreCrew, onEnterOperation }) {
  const handleAction = (callback) => {
    if (window.__elPlanEnkiPlayClick) window.__elPlanEnkiPlayClick();
    if (callback) callback();
  };

  return (
    <section className="relative min-h-[100svh] w-full flex flex-col justify-between px-4 py-6 sm:p-10 lg:p-12 overflow-x-clip bg-[#101010] text-[#E9DFC9] border-b border-[#A71920]/40">
      {/* Moving Red Surveillance Laser Line */}
      <div className="epe-laser-line" />

      {/* Background Ambience & Noise */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#A71920]/20 via-[#101010]/80 to-[#080808] pointer-events-none" />

      {/* Top Telemetry Header */}
      <div className="relative z-10 w-full flex flex-wrap items-center justify-between gap-2 sm:gap-4 text-[10px] sm:text-xs font-mono text-[#89847D] border-b border-zinc-800/80 pb-3 sm:pb-4">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
          <span className="flex h-2 w-2 rounded-full bg-[#A71920] animate-ping shrink-0" />
          <span className="text-white font-bold tracking-widest uppercase">
            ARCHIVE 001
          </span>
          <span className="hidden sm:inline text-zinc-600">/</span>
          <span className="text-[#ff3b45] font-semibold tracking-wider truncate">
            <TextDecryptor text="ONE-MAN OPERATION" speed={25} delay={300} />
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden md:inline text-zinc-500">PROYEK FIKSI // FOR FUN</span>
          <RedStamp text="ACCESS GRANTED" rotation={2} variant="verified" className="text-[10px] sm:text-xs py-0.5 px-2" />
        </div>
      </div>

      {/* Main Center Stage: Dramatic Typography & Portrait */}
      <div className="relative z-10 my-auto py-8 sm:py-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Typography Hero */}
        <div className="lg:col-span-7 flex flex-col space-y-5 sm:space-y-6 min-w-0">
          <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono tracking-[0.2em] text-[#A71920] uppercase font-bold">
            <Crosshair className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A71920] shrink-0" />
            <span>CLASSIFIED FILE // ENKI</span>
          </div>

          <h1 className="text-6xl sm:text-8xl xl:text-[9.5rem] epe-font-display font-black tracking-tight text-white uppercase leading-[0.84] drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)] break-words">
            EL PLAN <br />
            <span className="text-[#A71920] drop-shadow-[0_0_35px_rgba(167,25,32,0.6)]">
              ENKI
            </span>
          </h1>

          <div className="text-xl sm:text-3xl epe-font-editorial italic text-[#E9DFC9] tracking-wide font-semibold">
            “{organizationProfile.tagline}”
          </div>

          <p className="text-xs sm:text-sm md:text-base font-mono text-zinc-300 leading-relaxed max-w-xl border-l-2 border-[#A71920] pl-3.5 sm:pl-4 bg-[#161616]/80 py-3 pr-3.5 rounded-r">
            {organizationProfile.manifestoLead}
          </p>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <button
              onClick={() => handleAction(onEnterOperation)}
              onMouseEnter={() => setCursorState("enter")}
              onMouseLeave={() => setCursorState("default")}
              type="button"
              className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 rounded bg-[#A71920] hover:bg-[#d91c24] text-white font-mono font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-[0_4px_20px_rgba(167,25,32,0.4)] hover:shadow-[0_4px_30px_rgba(217,28,36,0.6)] active:scale-95"
            >
              <span>MASUK KE OPERASI</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </button>

            <button
              onClick={() => handleAction(onExploreCrew)}
              onMouseEnter={() => setCursorState("inspect")}
              onMouseLeave={() => setCursorState("default")}
              type="button"
              className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 rounded bg-[#1B1B1B] hover:bg-[#252525] border border-zinc-700 text-[#E9DFC9] hover:text-white font-mono font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 cursor-pointer active:scale-95"
            >
              <Users className="w-4 h-4 text-[#A71920]" />
              <span>LIHAT 9 IDENTITAS</span>
            </button>
          </div>
        </div>

        {/* Right Portrait: Studio Crimson Shirt, Black Waistcoat & Fedora */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative min-w-0">
          <div className="relative w-full max-w-[300px] sm:max-w-sm lg:max-w-md aspect-[3/4] border-2 border-[#A71920]/70 bg-[#090909] rounded-lg overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_30px_rgba(167,25,32,0.35)] group">
            <img
              src="/el-plan-enki/personnel/dali_cover.jpg"
              alt="Enki — The One-Man Syndicate"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 epe-scanlines pointer-events-none opacity-35" />

            <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-[#101010]/85 backdrop-blur-md p-1.5 sm:p-2 rounded-lg border border-[#A71920]/60 shadow-lg">
              <DaliMaskSvg className="w-8 h-11 sm:w-10 sm:h-14" glow={true} />
            </div>

            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-2.5 sm:p-3 bg-[#101010]/90 backdrop-blur-md border border-[#A71920]/50 rounded flex items-center justify-between gap-2 text-[10px] sm:text-xs font-mono">
              <div className="min-w-0">
                <div className="text-[9px] sm:text-[10px] text-[#ff3b45] uppercase font-bold truncate">
                  SUBJECT 001
                </div>
                <div className="text-white font-bold tracking-wider truncate">
                  ENKI // ALL ROLES
                </div>
              </div>
              <RedStamp text="FILE 001" rotation={-5} className="text-[9px] sm:text-[10px] py-0.5 px-2 shrink-0" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Telemetry */}
      <div className="relative z-10 w-full flex flex-wrap items-center justify-between gap-2 sm:gap-4 text-[10px] sm:text-[11px] font-mono text-[#89847D] border-t border-zinc-800/80 pt-3 sm:pt-4">
        <div>ONE FACE. MANY CRINGE. ZERO REGRET.</div>
        <div className="flex flex-wrap items-center gap-3 sm:gap-6">
          <span>ORANG: 01</span>
          <span className="text-[#A71920] font-bold">REKRUTMEN: TUTUP</span>
        </div>
      </div>
    </section>
  );
}
