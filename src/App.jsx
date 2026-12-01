import { useState, useEffect } from 'react';
import { AtmosphereProvider } from './context/AtmosphereContext';
import PixelSky from './components/layout/PixelSky';
import DarknessOverlay from './components/layout/DarknessOverlay';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AtmosphereBanner from './components/banner/AtmosphereBanner';
import HeroSection from './components/hero/HeroSection';
import AboutSection from './components/about/AboutSection';
import ProjectsSection from './components/projects/ProjectsSection';
import JourneySection from './components/journey/JourneySection';
import EngineeringShowcase from './components/garden/EngineeringShowcase';
import ToolboxSection from './components/toolbox/ToolboxSection';
import ContactSection from './components/contact/ContactSection';
import YarnCatFollower from './components/interactive/YarnCatFollower';
import GoldenStarCursor from './components/interactive/GoldenStarCursor';
import CaseStudyModal from './components/modal/CaseStudyModal';

export default function App() {
  const [globalModalId, setGlobalModalId] = useState(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const scrollTarget = new URLSearchParams(window.location.search).get('scroll');
      if (scrollTarget) {
        setTimeout(() => {
          const el = document.getElementById(scrollTarget);
          if (el) el.scrollIntoView({ behavior: 'instant' });
          else if (!isNaN(scrollTarget)) window.scrollTo(0, parseInt(scrollTarget, 10));
        }, 300);
      }
    }
  }, []);

  return (
    <AtmosphereProvider>
      {/* Global fixed layers (z-index independent) */}
      <PixelSky />
      <DarknessOverlay />
      <GoldenStarCursor />

      {/*
        Root page wrapper — flex flex-col min-h-screen min-h-[100dvh] guarantees
        the footer sits flush at the bottom edge on short screens and follows content
        naturally on long pages with 0px unwanted gap below.
      */}
      <div className="relative pixel-grid-bg min-h-screen min-h-[100dvh] flex flex-col flex-1">
        {/* Yarn cat traverses the whole page — must be direct child of this relative wrapper */}
        <YarnCatFollower />

        <Navbar />

        <main id="top" className="flex-1 relative z-10 flex flex-col">
          <div className="max-w-6xl mx-auto w-full pl-9 pr-4 min-[769px]:px-gutter-lg pt-gutter-lg pb-section flex flex-col gap-section flex-1">
            <AtmosphereBanner />
            <HeroSection />
            <AboutSection />
            <ProjectsSection />
            <JourneySection />
            <EngineeringShowcase />
            <ToolboxSection />
            <ContactSection onOpenResume={() => setGlobalModalId('resume')} />
          </div>
        </main>

        <Footer />
      </div>

      {globalModalId && (
        <CaseStudyModal
          projectId={globalModalId}
          onClose={() => setGlobalModalId(null)}
          onNavigate={setGlobalModalId}
        />
      )}
    </AtmosphereProvider>
  );
}
