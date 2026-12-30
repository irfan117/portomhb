import React, { useState, useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/elPlanEnki.css";
import { CustomCursor } from "./components/CustomCursor";
import { AudioEngine } from "./components/AudioEngine";
import { ClassifiedPreloader } from "./components/ClassifiedPreloader";
import { PersonnelDossierModal } from "./components/PersonnelDossierModal";
import { DaliMaskSvg } from "./components/DaliMaskSvg";
import { Scene01ClassifiedAccess } from "./components/Scene01ClassifiedAccess";
import { Scene02TheFounder } from "./components/Scene02TheFounder";
import { Scene03TheCrew } from "./components/Scene03TheCrew";
import { Scene04TheInvestigation } from "./components/Scene04TheInvestigation";
import { Scene05TheOperationRoom } from "./components/Scene05TheOperationRoom";
import { Scene05BThePerimeter } from "./components/Scene05BThePerimeter";
import { Scene06TheManifesto } from "./components/Scene06TheManifesto";
import { Scene07TheFinalFrame } from "./components/Scene07TheFinalFrame";
import { ArrowLeft, Menu, X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function ElPlanEnkiLayout({ onBackToPortfolio }) {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [selectedOperative, setSelectedOperative] = useState(null);
  const [cursorState, setCursorState] = useState("default");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const lenisRef = useRef(null);

  // Initialize Lenis Smooth Scroll synced with GSAP ScrollTrigger (Isolated to El Plan Enki)
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "El Plan Enki — The One-Man Operation";
    window.scrollTo({ top: 0, behavior: "instant" });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => {
        document.title = prevTitle;
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const updateTicker = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      document.title = prevTitle;
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = (id) => {
    setMobileNavOpen(false);
    const element = document.getElementById(id);
    if (element) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(element, { offset: -40 });
      } else {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleReturn = () => {
    if (onBackToPortfolio) {
      onBackToPortfolio();
    } else {
      window.location.hash = "";
      window.location.pathname = "/";
    }
  };

  return (
    <div className="el-plan-enki-root selection:bg-[#A71920] selection:text-white">
      {/* Film Grain Texture Overlay */}
      <div className="epe-grain-overlay" />

      {/* Custom Spring Reticle Cursor (Desktop only) */}
      <CustomCursor cursorState={cursorState} />

      {/* Cinematic Military Preloader */}
      {!preloaderDone && (
        <ClassifiedPreloader onFinish={() => setPreloaderDone(true)} />
      )}

      {/* Sticky Floating Operation Command HUD */}
      <header className="sticky top-0 z-[100] w-full bg-[#101010]/90 backdrop-blur-md border-b border-[#A71920]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          {/* Brand Mark */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollToSection("top")}
              type="button"
              className="flex items-center gap-2 text-white font-mono font-bold tracking-wider hover:text-[#ff3b45] transition-colors cursor-pointer"
            >
              <DaliMaskSvg className="w-5 h-7" />
              <span className="epe-font-display text-xl tracking-widest text-[#A71920]">
                EL PLAN ENKI
              </span>
            </button>
            <span className="hidden md:inline px-2 py-0.5 rounded text-[10px] font-mono bg-[#A71920]/20 text-[#ff3b45] border border-[#A71920]/40">
              ONE-MAN SYNDICATE
            </span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-5 text-xs font-mono text-zinc-400">
            <button
              onClick={() => scrollToSection("the-founder")}
              type="button"
              className="hover:text-white transition-colors cursor-pointer"
            >
              01 THE FOUNDER
            </button>
            <button
              onClick={() => scrollToSection("the-crew")}
              type="button"
              className="hover:text-white transition-colors cursor-pointer"
            >
              02 THE CREW (09)
            </button>
            <button
              onClick={() => scrollToSection("the-investigation")}
              type="button"
              className="hover:text-white transition-colors cursor-pointer"
            >
              03 INVESTIGATION
            </button>
            <button
              onClick={() => scrollToSection("the-operation-room")}
              type="button"
              className="hover:text-white transition-colors cursor-pointer text-[#ff3b45] font-bold"
            >
              04 3D BANK ANATOMY
            </button>
            <button
              onClick={() => scrollToSection("the-perimeter")}
              type="button"
              className="hover:text-white transition-colors cursor-pointer text-cyan-400 font-bold"
            >
              05 CITY PERIMETER
            </button>
            <button
              onClick={() => scrollToSection("the-manifesto")}
              type="button"
              className="hover:text-white transition-colors cursor-pointer"
            >
              06 MANIFESTO
            </button>
          </nav>

          {/* Right Controls: Audio Synth Engine & Escape Button */}
          <div className="flex items-center gap-3">
            {/* Audio Ambience Synthesizer */}
            <AudioEngine setCursorState={setCursorState} />

            {/* Return to Portfolio button */}
            <button
              onClick={handleReturn}
              onMouseEnter={() => setCursorState("close")}
              onMouseLeave={() => setCursorState("default")}
              type="button"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#1B1B1B] hover:bg-zinc-800 border border-zinc-700 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer"
              title="Kembali ke Portfolio Utama"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>PORTFOLIO</span>
            </button>

            {/* Mobile Nav Toggle */}
            <button
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              type="button"
              className="lg:hidden p-1.5 text-zinc-400 hover:text-white"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileNavOpen && (
          <div className="lg:hidden bg-[#141414] border-b border-[#A71920]/40 px-4 py-4 space-y-3 font-mono text-xs text-zinc-300">
            <button
              onClick={() => scrollToSection("the-founder")}
              type="button"
              className="block w-full text-left py-1 hover:text-[#ff3b45]"
            >
              01 THE FOUNDER
            </button>
            <button
              onClick={() => scrollToSection("the-crew")}
              type="button"
              className="block w-full text-left py-1 hover:text-[#ff3b45]"
            >
              02 THE CREW (09 OPERATIVES)
            </button>
            <button
              onClick={() => scrollToSection("the-investigation")}
              type="button"
              className="block w-full text-left py-1 hover:text-[#ff3b45]"
            >
              03 THE INVESTIGATION (EVIDENCE BOARD)
            </button>
            <button
              onClick={() => scrollToSection("the-operation-room")}
              type="button"
              className="block w-full text-left py-1 text-[#ff3b45] font-bold"
            >
              04 3D BANK ANATOMY & OPERATION ROOM
            </button>
            <button
              onClick={() => scrollToSection("the-perimeter")}
              type="button"
              className="block w-full text-left py-1 text-cyan-400 font-bold"
            >
              05 CITY PERIMETER & TOPOGRAPHY
            </button>
            <button
              onClick={() => scrollToSection("the-manifesto")}
              type="button"
              className="block w-full text-left py-1 hover:text-[#ff3b45]"
            >
              06 MANIFESTO
            </button>
            <button
              onClick={handleReturn}
              type="button"
              className="inline-flex items-center gap-1.5 text-[#A71920] font-bold pt-2 border-t border-zinc-800 w-full"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>KEMBALI KE PORTFOLIO</span>
            </button>
          </div>
        )}
      </header>

      {/* Main Storytelling Experience */}
      <main id="top">
        <Scene01ClassifiedAccess
          setCursorState={setCursorState}
          onExploreCrew={() => scrollToSection("the-crew")}
          onEnterOperation={() => scrollToSection("the-founder")}
        />

        <Scene02TheFounder
          setCursorState={setCursorState}
          onExploreCrew={() => scrollToSection("the-crew")}
        />

        <Scene03TheCrew
          setCursorState={setCursorState}
          onSelectOperative={(person) => setSelectedOperative(person)}
        />

        <Scene04TheInvestigation
          setCursorState={setCursorState}
          onSelectOperative={(person) => setSelectedOperative(person)}
        />

        <Scene05TheOperationRoom
          setCursorState={setCursorState}
        />

        <Scene05BThePerimeter
          setCursorState={setCursorState}
        />

        <Scene06TheManifesto
          setCursorState={setCursorState}
        />

        <Scene07TheFinalFrame
          setCursorState={setCursorState}
          onReopen={() => scrollToSection("top")}
          onReturnToPortfolio={handleReturn}
        />
      </main>

      {/* Full-Screen Dossier Modal for Selected Operative */}
      {selectedOperative && (
        <PersonnelDossierModal
          operative={selectedOperative}
          onClose={() => setSelectedOperative(null)}
          setCursorState={setCursorState}
        />
      )}
    </div>
  );
}
