import React from "react";
import { ShieldCheck, UserCheck, Flame, Cpu, Eye } from "lucide-react";
import { RedStamp } from "./RedStamp";
import { SplitHeading } from "./SplitHeading";
import { organizationProfile } from "../data/elPlanEnkiData";

export function Scene02TheFounder({ setCursorState, onExploreCrew }) {
  const telemetry = [
    { label: "CHAIRMAN", value: "ENKI", icon: UserCheck },
    { label: "OPPOSITION", value: "NON-EXISTENT", icon: ShieldCheck },
    { label: "REPLACEMENT RISK", value: "0.00%", icon: Eye },
    { label: "PERSONNEL COUNT", value: "01 (SOLO ARCHITECT)", icon: Flame },
    { label: "OFFICIAL POSITION", value: "ALL DEPARTMENTS", icon: Cpu },
  ];

  return (
    <section
      id="the-founder"
      className="relative min-h-screen w-full py-24 px-6 sm:px-12 bg-[#0C0C0C] text-[#E9DFC9] border-b border-[#A71920]/40 overflow-hidden"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-[#A71920]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Pre-title */}
        <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-[#A71920] uppercase font-bold mb-8">
          <span className="w-8 h-[2px] bg-[#A71920]" />
          <span>SCENE 02 // DOSSIER DE ARCHITECT (PLENARY TABLE OF ONE)</span>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          {/* Left Column: Mastermind Solo Plenary Table Portrait */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-md aspect-[4/5] border-2 border-[#A71920] bg-[#141414] rounded-lg overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_25px_rgba(167,25,32,0.25)] group">
              <img
                src={organizationProfile.photos.founder}
                alt="Enki - The Founder at the Solo Plenary Table"
                className="w-full h-full object-cover object-center contrast-110 group-hover:scale-105 transition-all duration-700"
              />

              {/* Scanlines & Crosshair */}
              <div className="absolute inset-0 epe-scanlines pointer-events-none opacity-30" />
              <div className="epe-crosshair-h top-1/3" />
              <div className="epe-crosshair-v left-1/2" />

              {/* Floating Stamps */}
              <div className="absolute top-4 left-4">
                <RedStamp text="THE FOUNDER" rotation={-7} variant="danger" />
              </div>

              <div className="absolute bottom-4 right-4">
              <RedStamp text="UNANIMOUS VOTE: 1 - 0" rotation={4} variant="verified" />
              </div>
            </div>

            {/* Sub-caption under portrait */}
            <div className="mt-3 text-[11px] font-mono text-[#89847D] tracking-wider text-center">
              FIG 02.1 // RAPAT PLENO TAHUNAN ORGANISASI. DIHADIRI SECARA LENGKAP OLEH 1 ORANG.
            </div>
          </div>

          {/* Right Column: Editorial Typography & Telemetry */}
          <div className="lg:col-span-7 flex flex-col space-y-8">
            <div>
              <span className="text-xs font-mono tracking-[0.2em] text-[#A71920] uppercase font-bold">
                OPERATIONAL LEADERSHIP
              </span>
              <SplitHeading
                as="h2"
                splitBy="words"
                className="text-3xl sm:text-5xl lg:text-6xl epe-font-editorial font-bold italic text-white tracking-tight leading-[1.1] mt-2 mb-4"
              >
                “{organizationProfile.headlineFounder}”
              </SplitHeading>
              <p className="text-base sm:text-lg font-mono text-zinc-300 leading-relaxed border-l-2 border-[#A71920] pl-5 bg-[#141414]/80 p-4 rounded-r">
                “{organizationProfile.founderPhilosophy}”
              </p>
            </div>

            {/* Secret Intelligence Telemetry Box */}
            <div className="bg-[#141414] border border-zinc-800/80 rounded-lg p-6 shadow-xl divide-y divide-zinc-800/80">
              <div className="pb-3 flex items-center justify-between text-xs font-mono">
                <span className="text-[#A71920] font-bold tracking-widest uppercase">
                  CLASSIFIED TELEMETRY DOSSIER
                </span>
                <span className="text-zinc-500">ID: ENKI-001-ALPHA</span>
              </div>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {telemetry.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="p-3 bg-[#1B1B1B] rounded border border-zinc-800">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#89847D] uppercase tracking-wider mb-1">
                        <Icon className="w-3.5 h-3.5 text-[#A71920]" />
                        <span>{item.label}</span>
                      </div>
                      <div className="text-xs sm:text-sm font-mono font-bold text-white tracking-wide">
                        {item.value}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 text-xs font-mono text-[#89847D] leading-relaxed">
                <span className="text-[#ff3b45] font-bold">CATATAN KOMANDO: </span>
                Seluruh keputusan perampokan, perencanaan rute, arsitektur teknis, hingga pengalihan perhatian polisi disetujui di meja putih ini—tanpa perdebatan, karena seluruh peserta rapat adalah orang yang sama.
              </div>
            </div>

            {/* Transition CTA */}
            <div>
              <button
                onClick={onExploreCrew}
                onMouseEnter={() => setCursorState?.("inspect")}
                onMouseLeave={() => setCursorState?.("default")}
                type="button"
                className="inline-flex items-center gap-3 px-6 py-3 rounded bg-[#1B1B1B] hover:bg-[#A71920] text-[#E9DFC9] hover:text-white border border-[#A71920]/40 font-mono text-xs font-bold tracking-widest uppercase transition-all duration-200 cursor-pointer shadow-lg active:scale-95"
              >
                <span>INSPEKSI KESEMBILAN IDENTITAS (THE CREW) →</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
