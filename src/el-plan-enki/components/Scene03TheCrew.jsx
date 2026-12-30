import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Eye, Shield, Terminal, Zap, Laugh, ShieldAlert, Radio, Wrench, Brain, MapPin, ArrowUpRight } from "lucide-react";
import { crewPersonnel } from "../data/elPlanEnkiData";
import { RedStamp } from "./RedStamp";
import { SplitHeading } from "./SplitHeading";

gsap.registerPlugin(ScrollTrigger);

export function Scene03TheCrew({ onSelectOperative, setCursorState }) {
  const [selectedFilter, setSelectedFilter] = useState("ALL");
  const [horizontalMode, setHorizontalMode] = useState(() =>
    window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  const filterOptions = ["ALL", "COMMAND", "ACTION", "TECHNICAL", "DEFENSE"];

  const getFilteredCrew = () => {
    if (selectedFilter === "ALL") return crewPersonnel;
    if (selectedFilter === "COMMAND")
      return crewPersonnel.filter((c) => ["BERLIN", "THE PROFESSOR", "NAIROBI"].includes(c.codename));
    if (selectedFilter === "ACTION")
      return crewPersonnel.filter((c) => ["TOKYO", "DENVER"].includes(c.codename));
    if (selectedFilter === "TECHNICAL")
      return crewPersonnel.filter((c) => ["RÍO", "MOSCOW"].includes(c.codename));
    if (selectedFilter === "DEFENSE")
      return crewPersonnel.filter((c) => ["HELSINKI", "OSLO"].includes(c.codename));
    return crewPersonnel;
  };

  const filteredCrew = getFilteredCrew();

  useEffect(() => {
    const finePointer = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMode = () => setHorizontalMode(finePointer.matches && !reducedMotion.matches);
    finePointer.addEventListener("change", updateMode);
    reducedMotion.addEventListener("change", updateMode);
    return () => {
      finePointer.removeEventListener("change", updateMode);
      reducedMotion.removeEventListener("change", updateMode);
    };
  }, []);

  useEffect(() => {
    if (!horizontalMode || !viewportRef.current || !trackRef.current) return undefined;

    const viewport = viewportRef.current;
    const track = trackRef.current;
    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", handleResize);
    const ctx = gsap.context(() => {
      const travel = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      if (travel() <= 0) return;
      gsap.to(track, {
        x: () => -travel(),
        ease: "none",
        scrollTrigger: {
          trigger: viewport,
          start: "top top+=96",
          end: () => `+=${travel()}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, viewport);

    return () => {
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, [selectedFilter, horizontalMode]);

  const getIconForRole = (name) => {
    switch (name) {
      case "BERLIN": return Shield;
      case "TOKYO": return Zap;
      case "RÍO": return Terminal;
      case "NAIROBI": return Eye;
      case "DENVER": return Laugh;
      case "HELSINKI": return ShieldAlert;
      case "OSLO": return Radio;
      case "MOSCOW": return Wrench;
      case "THE PROFESSOR": return Brain;
      default: return Eye;
    }
  };

  return (
    <section
      id="the-crew"
      className="relative min-h-screen w-full py-16 sm:py-24 px-4 sm:px-10 lg:px-12 bg-[#101010] text-[#E9DFC9] border-b border-[#A71920]/40 overflow-x-clip"
    >
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#A71920]/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-6 border-b border-zinc-800/80">
          <div>
            <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-[#A71920] uppercase font-bold mb-2">
              <span className="w-8 h-[2px] bg-[#A71920]" />
              <span>SCENE 03 // THE OPERATIVES (01 – 09)</span>
            </div>
            <SplitHeading
              as="h2"
              className="text-4xl sm:text-6xl lg:text-7xl epe-font-display uppercase tracking-tight text-white"
            >
              NINE ROLES. ONE FACE.
            </SplitHeading>
            <p className="text-xs sm:text-sm font-mono text-[#89847D] mt-2 max-w-2xl">
              Sembilan gaya, satu wajah. Klik kartu mana pun untuk membuka berkas lengkapnya.
            </p>
          </div>

          {/* Department Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {filterOptions.map((f) => (
              <button
                key={f}
                onClick={() => setSelectedFilter(f)}
                type="button"
                className={`px-3.5 py-1.5 rounded text-xs font-mono tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                  selectedFilter === f
                    ? "bg-[#A71920] text-white font-bold shadow-[0_0_15px_rgba(167,25,32,0.5)]"
                    : "bg-[#1B1B1B] text-[#89847D] hover:text-white border border-zinc-800"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop becomes a pinned horizontal dossier sequence; touch/reduced-motion stays a grid. */}
        <div ref={viewportRef} className={`epe-crew-viewport ${horizontalMode ? "epe-crew-viewport--pinned" : ""}`}>
        <div ref={trackRef} className={`epe-crew-track ${horizontalMode ? "epe-crew-track--horizontal" : "grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8"}`}>
          {filteredCrew.map((person, idx) => {
            const RoleIcon = getIconForRole(person.codename);

            return (
              <article
                key={person.code}
                onClick={() => onSelectOperative(person)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelectOperative(person);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Buka dossier ${person.codename}, ${person.titleRole}`}
                onMouseEnter={() => setCursorState?.("inspect")}
                onMouseLeave={() => setCursorState?.("default")}
                className={`epe-crew-card ${horizontalMode ? "" : "md:col-span-6 lg:col-span-4"} group relative bg-[#151515] border border-zinc-800 hover:border-[#A71920] rounded-lg overflow-hidden flex flex-col justify-between transition-all duration-300 cursor-pointer shadow-xl hover:shadow-[0_18px_50px_rgba(167,25,32,0.25)]`}
              >
                {/* Image Section */}
                <div className="relative w-full h-[300px] sm:h-[400px] bg-[#0A0A0A] overflow-hidden">
                  <img
                    src={person.photo}
                    alt={person.codename}
                    loading="lazy"
                    className="w-full h-full object-cover object-top grayscale-[35%] contrast-115 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />

                  {/* Subtle Bottom Vignette Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-black/30 opacity-90 pointer-events-none" />

                  {/* Scanlines on hover */}
                  <div className="absolute inset-0 epe-scanlines pointer-events-none opacity-25 group-hover:opacity-45 transition-opacity" />

                  {/* Top-Left Code Badge */}
                  <div className="absolute top-4 left-4 bg-[#101010]/85 backdrop-blur-md px-3 py-1 rounded border border-[#A71920]/50 text-xs font-mono font-bold text-white flex items-center gap-2">
                    <span className="text-[#ff3b45]">OPERATIVE</span>
                    <span>#{person.code}</span>
                  </div>

                  {/* Top-Right Bank Sector Assignment */}
                  <div className="absolute top-4 right-4 bg-[#101010]/85 backdrop-blur-md px-2.5 py-1 rounded border border-zinc-700/80 text-[10px] font-mono text-[#E9DFC9] flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#A71920]" />
                    <span>{person.bankSector}</span>
                  </div>

                  {/* Bottom-Right Status Stamp */}
                  <div className="absolute bottom-4 right-4 opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-transform">
                    <RedStamp
                      text={person.codename}
                      rotation={idx % 2 === 0 ? -4 : 3}
                      className="text-xs py-0.5"
                    />
                  </div>
                </div>

                {/* Card Editorial Metadata Bottom */}
                <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-[11px] sm:text-xs font-mono text-[#A71920] font-bold mb-1 gap-2">
                      <span className="tracking-wider uppercase truncate">{person.department}</span>
                      <RoleIcon className="w-4 h-4 text-[#A71920] shrink-0" />
                    </div>

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-3xl sm:text-4xl epe-font-display uppercase tracking-wider text-white group-hover:text-[#ff3b45] transition-colors">
                        {person.codename}
                      </h3>
                      <span className="text-sm sm:text-base epe-font-editorial italic text-[#E9DFC9]">
                        “{person.titleRole}”
                      </span>
                    </div>

                    {/* Visual Costume Proof Note */}
                    <div className="mt-2 text-[11px] font-mono text-zinc-400 bg-[#1B1B1B] px-3 py-1.5 rounded border border-zinc-800/90">
                      <span className="text-[#ff3b45] font-bold">CIRI: </span>
                      <span>{person.visualSignature}</span>
                    </div>

                    <p className="epe-font-editorial text-base italic text-zinc-200 mt-3.5 border-l-2 border-[#A71920] pl-3.5 leading-relaxed">
                      “{person.catchphrase}”
                    </p>
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono text-zinc-400">
                    <span className="group-hover:text-white transition-colors inline-flex items-center gap-1 font-bold truncate">
                      <span>BUKA BERKAS LENGKAP</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#ff3b45] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                    <span className="text-[#A71920] font-bold shrink-0">ENKI</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        </div>
      </div>
    </section>
  );
}
