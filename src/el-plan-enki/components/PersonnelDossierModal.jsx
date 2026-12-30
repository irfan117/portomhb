import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Fingerprint, Crosshair, Quote, FileText, SlidersHorizontal, MapPin } from "lucide-react";
import { RedStamp } from "./RedStamp";

export function PersonnelDossierModal({ operative, onClose, setCursorState }) {
  const [scanSplit, setScanSplit] = useState(72);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!operative) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9990] flex items-center justify-center p-3 sm:p-6 overflow-y-auto epe-dossier-scroll">
        {/* Backdrop with intense dark blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#080808]/95 backdrop-blur-md"
        />

        {/* Modal Window Dossier */}
        <motion.div
          initial={{ scale: 0.94, opacity: 0, y: 25 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.94, opacity: 0, y: 25 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-5xl bg-[#141414] border-2 border-[#A71920]/60 shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_30px_rgba(167,25,32,0.25)] rounded-lg overflow-hidden z-10 text-[#E9DFC9] my-auto"
        >
          {/* Top Dossier Header Bar */}
          <div className="h-12 bg-[#1B1B1B] border-b border-[#A71920]/40 px-4 flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-3">
              <span className="flex h-2 w-2 rounded-full bg-[#A71920] animate-pulse" />
              <span className="text-[#A71920] font-bold tracking-widest uppercase">
                DOSSIER DE ENKI // ARSIP #{operative.code}
              </span>
              <span className="hidden sm:inline text-zinc-500">|</span>
              <span className="hidden sm:inline text-[#89847D] tracking-wider">
                SECTOR: {operative.bankSector}
              </span>
            </div>

            <button
              onClick={onClose}
              onMouseEnter={() => setCursorState?.("close")}
              onMouseLeave={() => setCursorState?.("default")}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#A71920]/20 hover:bg-[#A71920] text-white text-xs font-mono font-bold tracking-wider transition-colors cursor-pointer border border-[#A71920]/50"
            >
              <span>TUTUP BERKAS [ESC]</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Dossier Content Grid */}
          <div className="p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Interactive Before/After Biometric Comparison Portrait */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full aspect-[3/4] max-h-[500px] border-2 border-[#A71920]/60 bg-[#0A0A0A] overflow-hidden rounded shadow-xl select-none">
                {/* Base Layer: Secondary / Alter-Ego Template Photo */}
                <img
                  src={operative.altPhoto || operative.photo}
                  alt={`${operative.codename} Template`}
                  className="w-full h-full object-cover object-top grayscale contrast-150 brightness-90"
                />

                {/* Top Clipped Layer: Primary Persona Portrait */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - scanSplit}% 0 0)` }}
                >
                  <img
                    src={operative.photo}
                    alt={operative.codename}
                    className="w-full h-full object-cover object-top contrast-110"
                  />
                </div>

                {/* Vertical Laser Split Divider Line */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-[#ff3b45] shadow-[0_0_15px_#ff3b45] pointer-events-none"
                  style={{ left: `${scanSplit}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#A71920] border border-white flex items-center justify-center shadow-lg">
                    <SlidersHorizontal className="w-3 h-3 text-white" />
                  </div>
                </div>

                {/* Surveillance Crosshairs & HUD Overlays */}
                <div className="absolute inset-0 epe-scanlines pointer-events-none opacity-35" />
                <div className="absolute top-3 left-3 flex items-center gap-1 text-[9px] font-mono text-[#ff3b45] bg-[#101010]/85 px-2 py-0.5 rounded border border-[#A71920]/40">
                  <Crosshair className="w-3 h-3 text-[#ff3b45]" />
                  <span>BIOMETRIC OVERLAY: {scanSplit}%</span>
                </div>

                <div className="absolute bottom-3 right-3">
                  <RedStamp text="SUBJECT: ENKI" rotation={-6} />
                </div>
              </div>

              {/* Interactive Biometric Comparison Range Control */}
              <div className="w-full mt-3 p-2.5 bg-[#191919] border border-zinc-800 rounded flex items-center gap-3 text-[10px] font-mono">
                <span className="text-[#ff3b45] font-bold uppercase shrink-0">SCANNER ALTER-EGO:</span>
                <input
                  type="range"
                  min="5"
                  max="95"
                  value={scanSplit}
                  onChange={(e) => setScanSplit(Number(e.target.value))}
                  className="w-full accent-[#A71920] cursor-ew-resize"
                />
              </div>

              {/* Fingerprint ID Badge under photo */}
              <div className="w-full mt-2.5 p-3 bg-[#1B1B1B] border border-zinc-800 rounded flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2 text-zinc-400">
                  <Fingerprint className="w-5 h-5 text-[#A71920]" />
                  <div>
                    <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Identitas Biometrik</div>
                    <div className="text-white font-bold tracking-wide">ENKI (Tunggal)</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Posisi Gedung</div>
                  <div className="text-[#ff3b45] font-bold flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{operative.bankSector}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Tactical Intel & Theatrical Lore */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
              <div>
                {/* Title & Role */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                  <div className="text-xs font-mono tracking-widest text-[#A71920] uppercase font-bold">
                    OPERATIVE NO. {operative.code} // {operative.department}
                  </div>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono tracking-wider bg-[#A71920]/20 text-[#ff3b45] border border-[#A71920]/40 font-bold">
                    {operative.status}
                  </span>
                </div>

                <h2 className="text-4xl sm:text-5xl epe-font-display uppercase tracking-wider text-white">
                  {operative.codename}
                </h2>
                <div className="text-lg sm:text-xl epe-font-editorial italic text-[#A71920] mb-3">
                  “{operative.titleRole}”
                </div>

                {/* Visual Costume Signature */}
                <div className="text-xs font-mono text-[#E9DFC9] bg-[#1D1516] border border-[#A71920]/30 px-3 py-2 rounded mb-4">
                  <span className="text-[#ff3b45] font-bold uppercase">Ciri Visual Rekaman: </span>
                  <span>{operative.visualSignature}</span>
                </div>

                {/* Character Traits Pills */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {operative.traits.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-xs font-mono tracking-wide bg-[#1B1B1B] text-[#E9DFC9] border border-zinc-700/80 rounded"
                    >
                      #{t}
                    </span>
                  ))}
                </div>

                {/* Enki Persona Catchphrase */}
                <div className="p-4 bg-[#1B1B1B]/90 border-l-4 border-[#A71920] rounded-r my-3 shadow-md">
                  <div className="text-[10px] font-mono text-[#89847D] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Quote className="w-3 h-3 text-[#A71920]" />
                    <span>Kutipan Karakter Utama</span>
                  </div>
                  <p className="epe-font-editorial text-lg sm:text-xl italic text-white leading-relaxed">
                    “{operative.catchphrase}”
                  </p>
                </div>

                {/* Field Motto */}
                {operative.cinematicMotto && (
                  <div className="p-3.5 bg-[#0A0A0A] border border-[#A71920]/30 rounded my-3">
                    <div className="text-[10px] font-mono text-[#ff3b45] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <FileText className="w-3 h-3" />
                      <span>{operative.cinematicMotto.context}</span>
                    </div>
                    <p className="epe-font-editorial text-base sm:text-lg italic text-[#E9DFC9]">
                      “{operative.cinematicMotto.text}”
                    </p>
                  </div>
                )}

                {/* Dossier Tactical Intelligence */}
                <div className="space-y-2.5 text-xs sm:text-sm font-mono text-zinc-300 leading-relaxed border-t border-zinc-800 pt-4">
                  <div>
                    <span className="text-[#A71920] font-bold uppercase tracking-wider">Profil Taktis: </span>
                    <span>{operative.dossier.profileSummary}</span>
                  </div>
                  <div>
                    <span className="text-[#E9DFC9] font-bold uppercase tracking-wider">Keahlian Khusus: </span>
                    <span>{operative.dossier.specialty}</span>
                  </div>
                  <div>
                    <span className="text-[#E9DFC9] font-bold uppercase tracking-wider">Atribut Ikonik: </span>
                    <span className="text-zinc-400">{operative.dossier.equipment}</span>
                  </div>
                  <div>
                    <span className="text-[#ff3b45] font-bold uppercase tracking-wider">Temuan Forensik: </span>
                    <span className="text-zinc-400 italic">{operative.dossier.investigationNote}</span>
                  </div>
                </div>
              </div>

              {/* Bottom Stamp & Signature Footer */}
              <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>BERKAS RAHASIA SINDICATO ENKI</span>
                <span className="text-[#A71920] font-bold">OTORISASI TUNGGAL: ENKI</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
