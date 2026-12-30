import React, { useState, useEffect, Suspense, lazy } from "react";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { HeroSection } from "./components/sections/HeroSection";
import { QuoteSection } from "./components/sections/QuoteSection";
import { VenturesSection } from "./components/sections/VenturesSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { JourneySection } from "./components/sections/JourneySection";
import { SkillsSection } from "./components/sections/SkillsSection";
import { PhilosophySection } from "./components/sections/PhilosophySection";
import { ContactSection } from "./components/sections/ContactSection";
import { StoryArticlePage } from "./components/sections/StoryArticlePage";
import { ProjectCaseStudyPage } from "./components/sections/ProjectCaseStudyPage";

// Code-split El Plan Enki so the main portfolio remains featherlight
const ElPlanEnkiLayout = lazy(() =>
  import("./el-plan-enki/ElPlanEnkiLayout").then((m) => ({ default: m.ElPlanEnkiLayout }))
);

export function App() {
  const [activeStoryId, setActiveStoryId] = useState(null);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [isElPlanEnki, setIsElPlanEnki] = useState(() => {
    if (typeof window === "undefined") return false;
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    return (
      path === "/el-plan-enki" ||
      path === "/el-plan-enki/" ||
      hash.startsWith("#/el-plan-enki") ||
      hash.startsWith("#el-plan-enki")
    );
  });

  // Sync with URL Hash and Path for seamless back/forward navigation and shareable links
  useEffect(() => {
    const handleRouteSync = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash;

      // Isolated check for El Plan Enki fan page
      if (
        path === "/el-plan-enki" ||
        path === "/el-plan-enki/" ||
        hash.startsWith("#/el-plan-enki") ||
        hash.startsWith("#el-plan-enki")
      ) {
        setIsElPlanEnki(true);
        setActiveStoryId(null);
        setActiveProjectId(null);
        return;
      }

      setIsElPlanEnki(false);

      if (hash.startsWith("#/cerita/")) {
        const id = hash.replace("#/cerita/", "");
        setActiveStoryId(id);
        setActiveProjectId(null);
      } else if (hash.startsWith("#/proyek/")) {
        const id = hash.replace("#/proyek/", "");
        setActiveProjectId(id);
        setActiveStoryId(null);
      } else {
        // Return to home view
        setActiveStoryId(null);
        setActiveProjectId(null);
      }
    };

    window.addEventListener("hashchange", handleRouteSync);
    window.addEventListener("popstate", handleRouteSync);
    handleRouteSync();

    return () => {
      window.removeEventListener("hashchange", handleRouteSync);
      window.removeEventListener("popstate", handleRouteSync);
    };
  }, []);

  const handleSelectStory = (id) => {
    window.location.hash = `#/cerita/${id}`;
    setActiveStoryId(id);
    setActiveProjectId(null);
  };

  const handleSelectProject = (id) => {
    window.location.hash = `#/proyek/${id}`;
    setActiveProjectId(id);
    setActiveStoryId(null);
  };

  const handleBackToJourney = () => {
    window.location.hash = "#journey";
    setActiveStoryId(null);
  };

  const handleBackToProjects = () => {
    window.location.hash = "#projects";
    setActiveProjectId(null);
  };

  // 1. ISOLATED ROUTE: If user is on /el-plan-enki, render El Plan Enki fan page completely isolated
  if (isElPlanEnki) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#101010]" />}>
        <ElPlanEnkiLayout
          onBackToPortfolio={() => {
            setIsElPlanEnki(false);
            if (window.location.pathname.includes("el-plan-enki")) {
              window.history.pushState(null, "", "/");
            }
            window.location.hash = "";
          }}
        />
      </Suspense>
    );
  }

  // 2. If a story is active, show the News/Blog Editorial Article Page
  if (activeStoryId) {
    return (
      <StoryArticlePage
        key={activeStoryId}
        storyId={activeStoryId}
        onBack={handleBackToJourney}
        onSelectStory={handleSelectStory}
      />
    );
  }

  // 3. If a project is active, show the Full Dedicated Case Study Page
  if (activeProjectId) {
    return (
      <ProjectCaseStudyPage
        key={activeProjectId}
        projectId={activeProjectId}
        onBack={handleBackToProjects}
        onSelectProject={handleSelectProject}
      />
    );
  }

  // 4. Otherwise, show the main portfolio (100% untouched)
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-zinc-800 selection:text-zinc-100 flex flex-col justify-between">
      <Navbar />
      <main className="flex-1 overflow-x-clip">
        <HeroSection />
        <QuoteSection />
        <VenturesSection />
        <ProjectsSection onSelectProject={handleSelectProject} />
        <JourneySection onSelectStory={handleSelectStory} />
        <SkillsSection />
        <PhilosophySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
