import React, { useState, Suspense, lazy } from "react";
import { motion } from "motion/react";
import { Terminal, Video } from "lucide-react";
import { operationRoomLogs } from "../data/elPlanEnkiData";
import { SplitHeading } from "./SplitHeading";

const BankMiniature3D = lazy(() =>
  import("./BankMiniature3D").then((m) => ({ default: m.BankMiniature3D }))
);

const CityTopography3D = lazy(() =>
  import("./CityTopography3D").then((m) => ({ default: m.CityTopography3D }))
);

export function Scene05TheOperationRoom({ setCursorState }) {
  const [selectedLevelId, setSelectedLevelId] = useState("level-1");
  const [modelMode, setModelMode] = useState("bank"); // "bank" | "city"

  const cameras = [
    { id: "CAM-04", floorId: "level-4", label: "LVL 04 // MECHA HANGAR BASEMENT", operative: "TOKYO & OSLO", img: "/el-plan-enki/personnel/tokyo.jpg" },
    { id: "CAM-03", floorId: "level-3", label: "LVL 03 // EXECUTIVE SUITE & STRATEGY", operative: "BERLIN & PROFESSOR", img: "/el-plan-enki/personnel/berlin.jpg" },
    { id: "CAM-02", floorId: "level-2", label: "LVL 02 // ROTARY MONEY PRINTING", operative: "RÍO & NAIROBI", img: "/el-plan-enki/personnel/rio.jpg" },
    { id: "CAM-01", floorId: "level-1", label: "LVL 01 // MAIN LOBBY & HOSTAGES", operative: "HELSINKI & DENVER", img: "/el-plan-enki/personnel/helsinki.jpg" },
    { id: "CAM-00", floorId: "level-0", label: "LVL 00 // GOLD VAULT & TUNNEL", operative: "MOSCOW EXCAVATION", img: "/el-plan-enki/personnel/moscow.jpg" },
  ];
  const activeCam = Math.max(0, cameras.findIndex((camera) => camera.floorId === selectedLevelId));
  const activeCamera = cameras[activeCam];

  return (
    <section id="the-operation-room" className="relative min-h-screen w-full py-16 sm:py-24 px-4 sm:px-10 lg:px-12 bg-[#090909] text-[#E9DFC9] border-b border-[#A71920]/40 overflow-x-clip">
      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b1b1b_1px,transparent_1px),linear-gradient(to_bottom,#1b1b1b_1px,transparent_1px)] bg-[size:32px_32px] opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-[#A71920] uppercase font-bold mb-2">
              <span className="w-8 h-[2px] bg-[#A71920]" />
              <span>SCENE 05 // 3D ARCHITECTURAL ANATOMY & COMMAND ROOM</span>
            </div>
            <SplitHeading
              as="h2"
              className="text-3xl sm:text-5xl lg:text-6xl epe-font-display uppercase tracking-tight text-white"
            >
              UNDER CONTROL. ALLEGEDLY.
            </SplitHeading>
            <p className="text-xs sm:text-sm font-mono text-[#89847D] mt-2">
              Model 3D bank dan kota dengan mode X-Ray, akses tiap ruang, dan log komunikasi antar-sektor.
            </p>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-[#A71920]/20 border border-[#A71920]/40 text-[#ff3b45] text-xs font-mono font-bold shrink-0">
            <span className="w-2 h-2 rounded-full bg-[#ff3b45] animate-ping" />
            <span>3D TACTICAL MODEL + LIVE COMM</span>
          </div>
        </div>

        {/* Model Perspective Switcher */}
        <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2 mb-4 font-mono text-[11px] sm:text-xs">
          <button
            onClick={() => {
              setModelMode("bank");
              if (window.__elPlanEnkiPlayClick) window.__elPlanEnkiPlayClick();
            }}
            type="button"
            className={`px-3.5 sm:px-4 py-2.5 rounded-xl transition-all cursor-pointer border flex items-center justify-center sm:justify-start gap-2 ${
              modelMode === "bank"
                ? "bg-[#A71920] text-white border-[#ff3b45] font-bold shadow-[0_0_15px_rgba(167,25,32,0.4)]"
                : "bg-[#141414] text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700"
            }`}
          >
            <span>🏛️</span>
            <span>ARSITEKTUR BANK &amp; X-RAY</span>
          </button>
          <button
            onClick={() => {
              setModelMode("city");
              if (window.__elPlanEnkiPlayClick) window.__elPlanEnkiPlayClick();
            }}
            type="button"
            className={`px-3.5 sm:px-4 py-2.5 rounded-xl transition-all cursor-pointer border flex items-center justify-center sm:justify-start gap-2 ${
              modelMode === "city"
                ? "bg-cyan-600 text-white border-cyan-400 font-bold shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                : "bg-[#141414] text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700"
            }`}
          >
            <span>🏙️</span>
            <span>MASTERPLAN KAWASAN KOTA 3D</span>
          </button>
        </div>

        {/* Interactive 3D Model Display (Bank Miniature or City Topography) */}
        <Suspense
          fallback={
            <div className="h-[340px] sm:h-[460px] w-full bg-[#111111] border-2 border-[#A71920]/40 rounded-xl flex items-center justify-center font-mono text-xs text-[#89847D] mb-10 sm:mb-12">
              MEMUAT MODEL 3D...
            </div>
          }
        >
          {modelMode === "bank" ? (
            <BankMiniature3D
              setCursorState={setCursorState}
              selectedLevelId={selectedLevelId}
              onSelectLevel={setSelectedLevelId}
            />
          ) : (
            <div className="mb-12">
              <CityTopography3D setCursorState={setCursorState} />
            </div>
          )}
        </Suspense>

        {/* Tactical Grid: CCTV Feeds (Left) & Terminal Radio Log (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Security Camera Monitor */}
          <div className="lg:col-span-5 bg-[#141414] border-2 border-zinc-800 rounded-lg p-4 shadow-2xl flex flex-col space-y-4">
            <div className="flex items-center justify-between text-xs font-mono pb-2 border-b border-zinc-800">
              <div className="flex items-center gap-2 text-white font-bold">
                <Video className="w-4 h-4 text-[#A71920]" />
                <span>SURVEILLANCE FEED // {activeCamera.id}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#ff3b45] text-[10px] font-bold">
                <span className="w-2 h-2 rounded-full bg-[#ff3b45] animate-pulse" />
                <span>REC ●</span>
              </div>
            </div>

            {/* Video Screen Frame */}
            <div
              className="relative aspect-[4/3] bg-black border border-zinc-800 rounded overflow-hidden group"
              onMouseEnter={() => setCursorState?.("inspect")}
              onMouseLeave={() => setCursorState?.("default")}
            >
              <img
                src={activeCamera.img}
                alt={activeCamera.label}
                className="w-full h-full object-cover object-top grayscale contrast-125 filter opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
              />

              {/* Scanlines & Grain */}
              <div className="absolute inset-0 epe-scanlines pointer-events-none opacity-50" />

              {/* Camera Metadata Overlay */}
              <div className="absolute top-3 left-3 text-[10px] font-mono text-[#ff3b45] bg-black/85 px-2 py-0.5 rounded border border-[#A71920]/40">
                {activeCamera.label}
              </div>

              <div className="absolute bottom-3 left-3 text-[10px] font-mono text-white bg-black/85 px-2 py-0.5 rounded">
                ON SITE: {activeCamera.operative}
              </div>

              <div className="absolute bottom-3 right-3 text-[10px] font-mono text-[#89847D] bg-black/85 px-2 py-0.5 rounded">
                BIOMETRIC: ENKI
              </div>
            </div>

            {/* Camera Switcher Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-2">
              {cameras.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setSelectedLevelId(c.floorId);
                    if (window.__elPlanEnkiPlayClick) window.__elPlanEnkiPlayClick();
                  }}
                  type="button"
                  className={`p-2.5 rounded text-left text-xs font-mono transition-colors cursor-pointer border ${
                    selectedLevelId === c.floorId
                      ? "bg-[#A71920] text-white border-[#ff3b45] font-bold"
                      : "bg-[#1B1B1B] text-zinc-400 hover:text-white border-zinc-800"
                  }`}
                >
                  <div className="text-[10px] opacity-75">{c.id}</div>
                  <div className="truncate text-xs">{c.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Live Inter-Operative Chatter Terminal */}
          <div className="lg:col-span-7 bg-[#121212] border-2 border-zinc-800 rounded-lg shadow-2xl overflow-hidden flex flex-col h-[500px]">
            {/* Terminal Window Header */}
            <div className="h-10 bg-[#1A1A1A] border-b border-zinc-800 px-4 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2 text-zinc-300">
                <Terminal className="w-4 h-4 text-[#A71920]" />
                <span className="font-bold">INTERNAL RADIO COMM LOGS // ENKI SECURE FREQUENCY</span>
              </div>
              <span className="text-[10px] text-zinc-500">9 CHANNELS → 1 VOICE</span>
            </div>

            {/* Scrollable Chatter Stream */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-3 font-mono text-xs flex-1 epe-dossier-scroll">
              {operationRoomLogs.map((log, idx) => {
                const isSpecial = log.operative === "BERLIN" || log.operative === "THE PROFESSOR" || log.operative === "ENKI";
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.25, delay: idx * 0.04 }}
                    className={`p-3 rounded border transition-colors ${
                      isSpecial
                        ? "bg-[#191314] border-[#A71920]/50 text-white"
                        : "bg-[#151515] border-zinc-800/80 text-zinc-300"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] text-[#89847D] mb-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#ff3b45]">{log.operative}</span>
                        <span className="px-1.5 py-0.2 rounded bg-black/60 text-zinc-400 border border-zinc-800">
                          {log.sector}
                        </span>
                      </div>
                      <span>[{log.time}]</span>
                    </div>
                    <p className="leading-relaxed">
                      {log.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Terminal Footer */}
            <div className="p-3 bg-[#181818] border-t border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span className="text-zinc-400">STATUS: ZERO CASUALTIES // ALL DEBATES WON BY ENKI</span>
              <span className="text-[#A71920] font-bold">100% SOLO HARMONY</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
