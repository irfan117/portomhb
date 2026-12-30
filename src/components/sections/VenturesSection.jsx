import React from "react";
import { ArrowUpRight, ArrowRight, Heart, LayoutTemplate, Handshake, Check } from "lucide-react";
import { venturesData, partnershipFlow } from "../../data/venturesData";
import { SectionHeader } from "../common/SectionHeader";

function VenturePreview({ type }) {
  if (type === "invitation") {
    return (
      <div className="relative rounded-xl border border-zinc-800 bg-[#f6f1e7] text-zinc-900 overflow-hidden h-44 sm:h-48 p-4 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 border-b border-zinc-300/80 pb-2">
          <span>ssiti.tech</span>
          <span>EDITORIAL EDITION</span>
        </div>
        <div className="text-center space-y-1 my-auto">
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-rose-800/80">
            The Wedding of
          </div>
          <div className="text-2xl sm:text-3xl font-serif italic font-semibold tracking-tight text-zinc-900">
            Ayu &amp; Bima
          </div>
          <div className="text-[10px] font-mono text-zinc-600">
            Sabtu · 14.08 · Bandung
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
          <span className="px-2 py-0.5 rounded bg-zinc-900 text-zinc-100">RSVP Otomatis</span>
          <span className="text-zinc-600 truncate">WA Personal · Portal</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100 overflow-hidden h-44 sm:h-48 p-4 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 border-b border-zinc-800 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-zinc-600" />
          <span className="w-1.5 h-1.5 rounded-full bg-zinc-600" />
          <span className="ml-1 text-zinc-400">ows.my.id</span>
        </div>
        <span className="text-cyan-400">VENDOR PAGE</span>
      </div>
      <div className="space-y-2 my-auto">
        <div className="flex items-center justify-between gap-2">
          <div className="space-y-1.5 flex-1">
            <div className="h-2.5 w-3/4 rounded bg-zinc-200/90" />
            <div className="h-2 w-1/2 rounded bg-zinc-700" />
          </div>
          <div className="px-2 py-1 rounded bg-cyan-950 border border-cyan-800/80 text-[9px] font-mono text-cyan-300 shrink-0">
            Chat WA ↗
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5 pt-1">
          <div className="h-8 rounded border border-zinc-800 bg-zinc-900/70" />
          <div className="h-8 rounded border border-zinc-800 bg-zinc-900/70" />
          <div className="h-8 rounded border border-rose-800/60 bg-rose-950/40 flex items-center justify-center text-[8px] font-mono text-rose-300 px-1 text-center leading-tight">
            Sekarsiti
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
        <span>Katalog · Galeri · Leads</span>
        <span className="text-emerald-400">Slot Mitra</span>
      </div>
    </div>
  );
}

export function VenturesSection() {
  return (
    <section
      id="ventures"
      className="py-20 sm:py-24 border-b border-zinc-800/80 relative overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <SectionHeader title="Bisnis" />
            <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed -mt-4">
              Di luar pekerjaan teknis dan proyek klien, saya membangun dua produk yang saling menopang: satu jadi mesin utama, satu lagi jadi pembuka pintu ke pasar vendor pernikahan.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-400 shrink-0 self-start md:self-auto">
            <Handshake className="w-3.5 h-3.5 text-emerald-400" />
            <span>Model Akuisisi Kemitraan</span>
          </div>
        </div>

        {/* Two Venture Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-8">
          {venturesData.map((venture) => {
            const isPrimary = venture.accent === "rose";
            const Icon = isPrimary ? Heart : LayoutTemplate;

            return (
              <article
                key={venture.id}
                className="rounded-2xl border border-zinc-800/90 bg-zinc-900/30 hover:border-zinc-700 transition-colors p-5 sm:p-6 flex flex-col justify-between gap-5 min-w-0"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[10px] font-mono uppercase tracking-wider font-semibold ${
                        isPrimary
                          ? "bg-rose-950/60 border-rose-800/70 text-rose-300"
                          : "bg-cyan-950/60 border-cyan-800/70 text-cyan-300"
                      }`}
                    >
                      <Icon className="w-3 h-3" />
                      <span>{venture.badge}</span>
                    </span>
                    <span className="text-[11px] font-mono text-zinc-500 truncate">
                      {venture.domain}
                    </span>
                  </div>

                  <VenturePreview type={venture.previewType} />

                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {venture.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-zinc-400 mt-0.5">
                      {venture.tagline}
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed mt-3">
                      {venture.description}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-1">
                    {venture.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-zinc-400 leading-relaxed"
                      >
                        <Check
                          className={`w-3.5 h-3.5 mt-1 shrink-0 ${
                            isPrimary ? "text-rose-400" : "text-cyan-400"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-mono text-zinc-500 truncate">
                    {isPrimary ? "Core Product · Web App" : "Lead Generation · Agency"}
                  </span>
                  <a
                    href={venture.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-colors shrink-0 ${
                      isPrimary
                        ? "bg-zinc-100 hover:bg-white text-zinc-950"
                        : "bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-100"
                    }`}
                  >
                    <span>Kunjungi {venture.domain}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Partnership Strategy Loop */}
        <div className="rounded-2xl border border-zinc-800/90 bg-zinc-950/90 p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-5 border-b border-zinc-800/80">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                Kenapa Dibuat Dua Produk?
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mt-1">
                Alur Kemitraan OWS → Sekarsiti
              </h3>
            </div>
            <span className="text-[11px] font-mono text-zinc-500">
              Mulai dari bukti nyata, bukan pitch panjang.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {partnershipFlow.map((item, idx) => (
              <div
                key={item.step}
                className="relative rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-4 sm:p-5 flex flex-col gap-2 min-w-0"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-zinc-500">
                    LANGKAH {item.step}
                  </span>
                  {idx < partnershipFlow.length - 1 && (
                    <ArrowRight className="hidden md:block w-4 h-4 text-zinc-600" />
                  )}
                </div>
                <h4 className="text-sm sm:text-base font-bold text-zinc-100 leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
