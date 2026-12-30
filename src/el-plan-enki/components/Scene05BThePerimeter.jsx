import React, { useState, Suspense, lazy } from "react";
import { motion } from "motion/react";
import { Map, ShieldAlert, Navigation, Compass, Building2, Mountain, Grid3X3, Radio } from "lucide-react";
import { SplitHeading } from "./SplitHeading";

const CityTopography3D = lazy(() =>
  import("./CityTopography3D").then((m) => ({ default: m.CityTopography3D }))
);

export function Scene05BThePerimeter({ setCursorState }) {
  const [selectedSector, setSelectedSector] = useState("aerial");

  const perimeterIntel = [
    {
      id: "aerial",
      title: "KAWASAN KOTA & BUFFER ZONE",
      desc: "Grid bulevar 420m x 420m dengan 28 menara komersial yang mengelilingi plaza bank untuk memblokir sudut pandang satelit polisi.",
      icon: Compass,
      stat: "28 GEDUNG TINGGI",
    },
    {
      id: "front",
      title: "BARIKADE DEPAN & PLAZA",
      desc: "Akses bulevar Z = 36 dengan 6 undakan granit. Pasukan kepolisian dipancing berkumpul di titik sempit tanpa perlindungan samping.",
      icon: Building2,
      stat: "8 CHECKPOINTS",
    },
    {
      id: "topography",
      title: "KONTUR PERBUKITAN TERASERING",
      desc: "11 bukit terasering di perimeter utara dan selatan untuk jalur pelarian alternatif terowongan bawah tanah Moscow.",
      icon: Mountain,
      stat: "11 BUKIT KONTUR",
    },
    {
      id: "wireframe",
      title: "RADAR ELEKTRONIK ENKRIPSI",
      desc: "Mode deteksi sinyal frekuensi radio pengacau polisi yang dipancarkan dari menara pemancar rahasia di sayap gedung bank.",
      icon: Grid3X3,
      stat: "100% SIGNAL JAMMED",
    },
  ];

  const currentIntel = perimeterIntel.find((p) => p.id === selectedSector) || perimeterIntel[0];

  return (
    <section
      id="the-perimeter"
      className="relative min-h-screen w-full py-20 px-4 sm:px-8 lg:px-12 bg-[#080b12] text-[#E9DFC9] border-b border-[#A71920]/40 overflow-hidden"
    >
      {/* Blueprint Grid Texture Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#131b2e_1px,transparent_1px),linear-gradient(to_bottom,#131b2e_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-zinc-800/80">
          <div>
            <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-[#A71920] uppercase font-bold mb-2">
              <span className="w-8 h-[2px] bg-[#A71920]" />
              <span>SCENE 05.5 // THE URBAN PERIMETER & ESCAPE BLUEPRINT</span>
            </div>
            <SplitHeading
              as="h2"
              className="text-3xl sm:text-5xl lg:text-6xl epe-font-display uppercase tracking-tight text-white"
            >
              THE WHOLE CITY IS OUR STAGE.
            </SplitHeading>
            <p className="text-xs sm:text-sm font-mono text-[#89847D] mt-2 max-w-2xl leading-relaxed">
              Polisi mengira mereka mengepung sebuah bank. Padahal seluruh lanskap kota, bulevar jalan raya, dan elevasi perbukitan topografi adalah papan catur yang sudah dikendalikan oleh satu orang.
            </p>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#A71920]/20 border border-[#A71920]/40 text-[#ff3b45] text-xs font-mono font-bold shrink-0">
            <Radio className="w-3.5 h-3.5 animate-pulse text-[#ff3b45]" />
            <span>420m x 420m LIVE CORDON</span>
          </div>
        </div>

        {/* Half-Screen / Split-Section Masterpiece */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column (58%): Interactive 3D City & Topography Model */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 rounded-2xl overflow-hidden border-2 border-cyan-500/30 shadow-[0_20px_70px_rgba(0,0,0,0.8)] bg-[#090d16]">
              <Suspense
                fallback={
                  <div className="h-[480px] w-full flex items-center justify-center font-mono text-xs text-neutral-400">
                    MEMUAT TOPOGRAFI KAWASAN KOTA 3D...
                  </div>
                }
              >
                <CityTopography3D
                  setCursorState={setCursorState}
                  onSectorSelect={setSelectedSector}
                  compact={false}
                />
              </Suspense>
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-zinc-500 px-1">
              <span>* DRAG UNTUK ROTASI 360° · SCROLL UNTUK ZOOM · SHIFT+DRAG UNTUK GESER</span>
              <span className="text-cyan-400 font-bold">TOPOGRAFI: AKTIF</span>
            </div>
          </div>

          {/* Right Column (42%): Tactical Perimeter Dossier & Escape Routes */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4 bg-[#0d121c]/90 border-2 border-zinc-800 rounded-2xl p-6 sm:p-7 shadow-2xl backdrop-blur-md">
            <div>
              {/* Tactical Status Tag */}
              <div className="flex items-center justify-between text-xs font-mono pb-3 border-b border-white/10 mb-5">
                <span className="text-cyan-400 font-bold tracking-wider flex items-center gap-1.5 uppercase">
                  <Map className="w-4 h-4 text-cyan-400" />
                  KONTROL KAWASAN // SECTOR BRIEFING
                </span>
                <span className="text-xs font-bold text-amber-400">{currentIntel.stat}</span>
              </div>

              {/* Active Sector Card */}
              <motion.div
                key={selectedSector}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-[#121824] border border-cyan-500/40 rounded-xl p-5 mb-5 shadow-lg"
              >
                <div className="flex items-center gap-2.5 text-xs font-mono text-cyan-300 font-bold uppercase mb-2">
                  <currentIntel.icon className="w-4 h-4 text-cyan-400" />
                  <span>{currentIntel.title}</span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed font-sans">
                  {currentIntel.desc}
                </p>
              </motion.div>

              {/* Narcissistic Escape Doctrine Copy */}
              <div className="space-y-3 font-mono text-xs text-[#89847D] border-l-2 border-[#A71920] pl-3.5 my-4">
                <p className="text-neutral-300 italic epe-font-editorial text-sm">
                  “Setiap perampok amatir merencanakan cara masuk. Aku merancang seluruh tata kota Madrid agar polisi sendiri yang mengawal kepulanganku.”
                </p>
                <span className="text-[10px] text-[#ff3b45] font-bold block">— THE PROFESSOR (ENKI)</span>
              </div>

              {/* Live Tactical Metrics */}
              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <div className="bg-[#101522] border border-zinc-800 rounded-lg p-3 text-left">
                  <span className="text-[10px] font-mono text-zinc-500 block uppercase">AREA CAKUPAN</span>
                  <span className="text-sm font-bold font-mono text-white">176,400 m²</span>
                </div>
                <div className="bg-[#101522] border border-zinc-800 rounded-lg p-3 text-left">
                  <span className="text-[10px] font-mono text-zinc-500 block uppercase">JALUR KONTUR</span>
                  <span className="text-sm font-bold font-mono text-emerald-400">11 ELEVASI</span>
                </div>
                <div className="bg-[#101522] border border-zinc-800 rounded-lg p-3 text-left">
                  <span className="text-[10px] font-mono text-zinc-500 block uppercase">JALUR BULEVAR</span>
                  <span className="text-sm font-bold font-mono text-sky-400">4 RUTE CEPAT</span>
                </div>
                <div className="bg-[#101522] border border-zinc-800 rounded-lg p-3 text-left">
                  <span className="text-[10px] font-mono text-zinc-500 block uppercase">PELUANG KEPUNG</span>
                  <span className="text-sm font-bold font-mono text-rose-400">0.00% (NIHIL)</span>
                </div>
              </div>
            </div>

            {/* Sector Switcher Buttons */}
            <div className="pt-4 border-t border-white/10">
              <span className="text-[10px] font-mono text-zinc-400 block mb-2 uppercase">
                PILIH SEKTOR PENGAWASAN 3D:
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                {perimeterIntel.map((item) => {
                  const isSelected = selectedSector === item.id;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setSelectedSector(item.id);
                        if (window.__elPlanEnkiPlayClick) window.__elPlanEnkiPlayClick();
                      }}
                      type="button"
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2 ${
                        isSelected
                          ? "bg-cyan-500/25 border-cyan-400 text-white font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                          : "bg-[#101522] border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700"
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${isSelected ? "text-cyan-400" : "text-zinc-500"}`} />
                      <span className="truncate text-[11px]">{item.title.split(" ")[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Security Classification Bar */}
            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 pt-2 border-t border-zinc-800">
              <span className="flex items-center gap-1">
                <ShieldAlert className="w-3 h-3 text-[#A71920]" />
                ZONA PENGAWASAN TERTUTUP
              </span>
              <span className="text-neutral-400 font-bold flex items-center gap-1">
                <Navigation className="w-3 h-3 text-cyan-400" />
                GPS: 40.4031° N, 3.6688° W
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
