import React from "react";
import { ArrowUpRight, ArrowRight, Globe, Layers } from "lucide-react";
import {
  venturesOverview,
  primaryVentures,
  partnershipModel,
  livePartners,
} from "../../data/venturesData";
import { SectionHeader } from "../common/SectionHeader";

export function VenturesSection() {
  const { sekarsiti, ows } = primaryVentures;

  return (
    <section
      id="ventures"
      className="py-20 sm:py-24 border-b border-zinc-800/80 relative overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Section Header & Framing */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <SectionHeader title="Bisnis" />
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed -mt-4">
              {venturesOverview.lead}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={sekarsiti.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-mono font-semibold transition-colors"
            >
              <span>ssiti.tech</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={ows.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-mono font-semibold transition-colors"
            >
              <span>ows.my.id</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Compact Metric Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-zinc-800/90 rounded-2xl overflow-hidden divide-x divide-y lg:divide-y-0 divide-zinc-800/80 bg-zinc-950/80">
          {venturesOverview.metrics.map((item) => (
            <div key={item.value} className="p-4 sm:p-5 min-w-0">
              <div className="text-base sm:text-lg font-mono font-bold text-white truncate">
                {item.value}
              </div>
              <div className="text-xs text-zinc-300 font-medium mt-0.5">{item.label}</div>
              <div className="text-[11px] font-mono text-zinc-500 mt-1 truncate">
                {item.note}
              </div>
            </div>
          ))}
        </div>

        {/* Asymmetric Editorial Split: Sekarsiti (7) + OWS (5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Primary Business: Sekarsiti */}
          <article className="lg:col-span-7 rounded-2xl border border-zinc-800/90 bg-zinc-900/30 p-5 sm:p-7 flex flex-col justify-between gap-6 min-w-0">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-zinc-800/80">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="px-2.5 py-1 rounded bg-[#f6f1e7] text-zinc-900 text-[10px] font-mono uppercase tracking-wider font-bold shrink-0">
                    {sekarsiti.badge}
                  </span>
                  <span className="text-xs font-mono text-zinc-400 truncate">
                    {sekarsiti.domain}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-zinc-500">
                  Core Product
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[1fr_200px] gap-5 items-center">
                <div className="space-y-2.5 min-w-0">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {sekarsiti.name}
                  </h3>
                  <div className="text-xs font-mono text-zinc-400">
                    {sekarsiti.subtitle}
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed pt-1">
                    {sekarsiti.description}
                  </p>
                </div>

                {/* Minimal Atelier Preview Card */}
                <div className="rounded-xl border border-zinc-700/80 bg-[#f6f1e7] text-zinc-900 p-4 flex flex-col justify-between aspect-[4/3] sm:aspect-[4/4.2] select-none shrink-0">
                  <div className="flex items-center justify-between text-[9px] font-mono text-zinc-500 border-b border-zinc-300/80 pb-1.5">
                    <span>{sekarsiti.domain}</span>
                    <span>INVITE</span>
                  </div>
                  <div className="text-center space-y-1 my-auto">
                    <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-500">
                      Undangan Digital
                    </div>
                    <div className="text-2xl font-serif italic font-semibold text-zinc-900 leading-none">
                      Sekarsiti
                    </div>
                    <div className="text-[9px] font-mono text-zinc-600">
                      Editorial · Mobile-First
                    </div>
                  </div>
                  <div className="text-[9px] font-mono text-center py-1 rounded bg-zinc-900 text-zinc-100">
                    RSVP · WA Personal
                  </div>
                </div>
              </div>

              {/* 2x2 Capability Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {sekarsiti.capabilities.map((cap) => (
                  <div
                    key={cap.label}
                    className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-3.5"
                  >
                    <div className="text-xs font-mono font-semibold text-zinc-100">
                      {cap.label}
                    </div>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      {cap.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[11px] font-mono text-zinc-500">
                Hub kolaborasi vendor:{" "}
                <a
                  href={sekarsiti.hubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-300 hover:text-white underline underline-offset-4"
                >
                  {sekarsiti.hubDomain}
                </a>
              </span>
              <a
                href={sekarsiti.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-white hover:text-zinc-300 transition-colors"
              >
                <span>Buka {sekarsiti.domain}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>

          {/* Acquisition Engine: OWS */}
          <article className="lg:col-span-5 rounded-2xl border border-zinc-800/90 bg-zinc-950 p-5 sm:p-7 flex flex-col justify-between gap-6 min-w-0">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-zinc-800/80">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-2.5 py-1 rounded bg-zinc-900 border border-cyan-800/70 text-cyan-300 text-[10px] font-mono uppercase tracking-wider font-bold shrink-0">
                    {ows.badge}
                  </span>
                  <span className="text-xs font-mono text-zinc-400 truncate">
                    {ows.domain}
                  </span>
                </div>
                <Layers className="w-4 h-4 text-zinc-600 shrink-0" />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  {ows.name}
                </h3>
                <div className="text-xs font-mono text-zinc-400 mt-0.5">
                  {ows.subtitle}
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed mt-3">
                  {ows.description}
                </p>
              </div>

              {/* Compact Vendor Page Wireframe Diagram */}
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-3.5 space-y-2 select-none">
                <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                  <span>Struktur Halaman Mitra</span>
                  <span className="text-cyan-400">Live Template</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 text-[10px] font-mono">
                  <div className="rounded border border-zinc-800 bg-zinc-950 px-2 py-2 text-center text-zinc-300">
                    Profil
                  </div>
                  <div className="rounded border border-zinc-800 bg-zinc-950 px-2 py-2 text-center text-zinc-300">
                    Paket
                  </div>
                  <div className="rounded border border-zinc-800 bg-zinc-950 px-2 py-2 text-center text-zinc-300">
                    Galeri
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono">
                  <div className="rounded border border-amber-700/60 bg-amber-950/30 px-2 py-2 text-center text-amber-200">
                    Slot Sekarsiti
                  </div>
                  <div className="rounded border border-emerald-800/60 bg-emerald-950/30 px-2 py-2 text-center text-emerald-300">
                    WA Leads ↗
                  </div>
                </div>
              </div>

              <ul className="space-y-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {ows.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-3">
              <span className="text-[11px] font-mono text-zinc-500">
                Nilai jasa: Rp 3–5 jt
              </span>
              <a
                href={ows.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                <span>Buka {ows.domain}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        </div>

        {/* Partnership Mechanism (Clean horizontal numbered row) */}
        <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/20 p-5 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-zinc-800/80">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                Strategi Akuisisi
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-1">
                Alur OWS → Kemitraan → Sekarsiti
              </h3>
            </div>
            <p className="text-xs text-zinc-400 max-w-md sm:text-right leading-relaxed">
              Bukan skema gratis tanpa syarat, dan bukan janji komisi kosong — pertukaran nilai yang bisa langsung dirasakan dua pihak.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {partnershipModel.map((item, idx) => (
              <div key={item.step} className="relative flex flex-col gap-2.5 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-cyan-400">
                    {item.step}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                      {item.meta}
                    </span>
                    {idx < partnershipModel.length - 1 && (
                      <ArrowRight className="hidden md:block w-3.5 h-3.5 text-zinc-600" />
                    )}
                  </div>
                </div>
                <h4 className="text-base font-bold text-zinc-100 leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Live Partners Proof Strip (real onboarded vendors from projectkolaborasi) */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="font-semibold uppercase tracking-wider">
                Mitra Vendor Aktif ({livePartners.length})
              </span>
            </div>
            <span className="text-[11px] font-mono text-zinc-500">
              Website live di ekosistem mltr.my.id
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {livePartners.map((partner) => (
              <a
                key={partner.domain}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-zinc-800/80 hover:border-zinc-700 bg-zinc-950/70 hover:bg-zinc-900/60 p-4 flex items-center justify-between gap-3 transition-colors min-w-0"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-zinc-100 group-hover:text-white truncate">
                    {partner.name}
                  </div>
                  <div className="text-xs text-zinc-400 truncate mt-0.5">
                    {partner.role} · {partner.city}
                  </div>
                  <div className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-500 group-hover:text-cyan-400 mt-1.5 truncate">
                    <Globe className="w-3 h-3 shrink-0" />
                    <span className="truncate">{partner.domain}</span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-200 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
