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
    <section className="relative min-h-screen w-full flex flex-col justify-between p-6 sm:p-12 overflow-hidden bg-[#101010] text-[#E9DFC9] border-b border-[#A71920]/40">
      {/* Moving Red Surveillance Laser Line */}
      <div className="epe-laser-line" />

      {/* Background Ambience & Noise */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#A71920]/20 via-[#101010]/80 to-[#080808] pointer-events-none" />

      {/* Top Telemetry Header */}
      <div className="relative z-10 w-full flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#89847D] border-b border-zinc-800/80 pb-4">
        <div className="flex items-center gap-3">
          <span className="flex h-2.5 w-2.5 rounded-full bg-[#A71920] animate-ping" />
          <span className="text-white font-bold tracking-widest uppercase">
            ARCHIVE FILE NO. 001
          </span>
          <span className="text-zinc-600">/</span>
          <span className="text-[#ff3b45] font-semibold tracking-wider">
            <TextDecryptor text="CLEARANCE: LEVEL 5 OMNIPOTENT" speed={25} delay={300} />
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden sm:inline text-zinc-500">OPERATION: LA MAQUETA DE ENKI</span>
          <RedStamp text="ACCESS GRANTED" rotation={2} variant="verified" className="text-xs py-0.5" />
        </div>
      </div>

      {/* Main Center Stage: Dramatic Typography & Portrait */}
      <div className="relative z-10 my-auto py-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Typography Hero */}
        <div className="lg:col-span-7 flex flex-col space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.25em] text-[#A71920] uppercase font-bold">
            <Crosshair className="w-4 h-4 text-[#A71920]" />
            <span>CLASSIFIED PERSONNEL FILE // SINDICATO DE ENKI</span>
          </div>

          <h1 className="text-7xl sm:text-8xl xl:text-[9.5rem] epe-font-display font-black tracking-tight text-white uppercase leading-[0.82] drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
            EL PLAN <br />
            <span className="text-[#A71920] drop-shadow-[0_0_35px_rgba(167,25,32,0.6)]">
              ENKI
            </span>
          </h1>

          <div className="text-2xl sm:text-3xl epe-font-editorial italic text-[#E9DFC9] tracking-wide font-semibold">
            “One Man. Nine Operatives. Zero Liability.”
          </div>

          <p className="text-sm sm:text-base font-mono text-zinc-300 leading-relaxed max-w-xl border-l-2 border-[#A71920] pl-4 bg-[#161616]/80 py-3 pr-4 rounded-r">
            {organizationProfile.manifestoLead}
          </p>

          {/* Action CTAs */}
          <div className="pt-3 flex flex-wrap items-center gap-4">
            <button
              onClick={() => handleAction(onEnterOperation)}
              onMouseEnter={() => setCursorState("enter")}
              onMouseLeave={() => setCursorState("default")}
              type="button"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded bg-[#A71920] hover:bg-[#d91c24] text-white font-mono font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-[0_4px_20px_rgba(167,25,32,0.4)] hover:shadow-[0_4px_30px_rgba(217,28,36,0.6)] active:scale-95"
            >
              <span>ENTER THE OPERATION</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </button>

            <button
              onClick={() => handleAction(onExploreCrew)}
              onMouseEnter={() => setCursorState("inspect")}
              onMouseLeave={() => setCursorState("default")}
              type="button"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded bg-[#1B1B1B] hover:bg-[#252525] border border-zinc-700 text-[#E9DFC9] hover:text-white font-mono font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 cursor-pointer active:scale-95"
            >
              <Users className="w-4 h-4 text-[#A71920]" />
              <span>INSPECT PERSONNEL (09)</span>
            </button>
          </div>
        </div>

        {/* Right Portrait: Studio Crimson Shirt, Black Waistcoat & Fedora */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          <div className="relative w-full max-w-md aspect-[3/4] border-2 border-[#A71920]/70 bg-[#090909] rounded-lg overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_30px_rgba(167,25,32,0.35)] group">
            {/* Image Portrait */}
            <img
              src="/el-plan-enki/personnel/dali_cover.jpg"
              alt="Enki — The One-Man Syndicate"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />

            {/* Subtle Scanlines Overlay */}
            <div className="absolute inset-0 epe-scanlines pointer-events-none opacity-35" />

            {/* Dalí Mask Graphic Badge in Corner */}
            <div className="absolute top-4 right-4 bg-[#101010]/85 backdrop-blur-md p-2 rounded-lg border border-[#A71920]/60 shadow-lg">
              <DaliMaskSvg className="w-10 h-14" glow={true} />
            </div>

            {/* Bottom Target Label */}
            <div className="absolute bottom-4 left-4 right-4 p-3 bg-[#101010]/90 backdrop-blur-md border border-[#A71920]/50 rounded flex items-center justify-between text-xs font-mono">
              <div>
                <div className="text-[10px] text-[#ff3b45] uppercase font-bold">CRIMSON VEST & FEDORA</div>
                <div className="text-white font-bold tracking-wider">ENKI // SOLE SYNDICATE</div>
              </div>
              <RedStamp text="ARCHIVE 001" rotation={-5} className="text-[10px] py-0.5 px-2" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Telemetry */}
      <div className="relative z-10 w-full flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono text-[#89847D] border-t border-zinc-800/80 pt-4">
        <div>CODENAME: THE ENKI SYNDICATE // 3D BANK ANATOMY READY</div>
        <div className="flex items-center gap-6">
          <span>PERSONNEL COUNT: 01</span>
          <span className="text-[#A71920] font-bold">RECRUITMENT: PERMANENTLY CLOSED</span>
        </div>
      </div>
    </section>
  );
}
