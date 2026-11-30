import { useState, useEffect, useCallback } from 'react';
import bedroomImg from '../../assets/images/bedroom-studio.jpg';

const HOTSPOTS = [
  {
    id: 'projects',
    label: 'Computer / Laptop → Projects',
    href: '#projects',
    ariaLabel: 'Explore Computer & Laptop — Projects',
    style: { left: '20%', top: '44%', width: '18%', height: '16%' },
    tipText: 'PROJECTS',
    tipPosition: 'top',
  },
  {
    id: 'about',
    label: 'Desk Chair → About Me',
    href: '#about',
    ariaLabel: 'About Nishtha — Desk Chair',
    style: { left: '33%', top: '54%', width: '22%', height: '28%' },
    tipText: 'ABOUT ME',
    tipPosition: 'top',
  },
  {
    id: 'bookshelf',
    label: 'Bookshelf → Technologies',
    href: '#technologies',
    ariaLabel: 'Explore Wall Bookshelf — Technologies',
    style: { left: '76%', top: '24%', width: '17%', height: '25%' },
    tipText: 'TECHNOLOGIES',
    tipPosition: 'top',
  },
  {
    id: 'garden',
    label: 'Night Sky Window → Showcase',
    href: '#showcase',
    ariaLabel: 'Explore Night Sky Window — Showcase',
    style: { left: '54%', top: '14%', width: '20%', height: '25%' },
    tipText: 'SHOWCASE',
    tipPosition: 'bottom',
  },
  {
    id: 'journey',
    label: 'Telescope & Journey → Experience',
    href: '#journey',
    ariaLabel: 'Explore Telescope & Journey — Experience & Timeline',
    style: { left: '53%', top: '39%', width: '19%', height: '28%' },
    tipText: 'JOURNEY',
    tipPosition: 'bottom',
  },
  {
    id: 'toolbox',
    label: 'Studio Toolbox → Technologies',
    href: '#technologies',
    ariaLabel: 'Explore Studio Toolbox — Technologies',
    style: { left: '42%', top: '78%', width: '18%', height: '15%' },
    tipText: 'TECHNOLOGIES',
    tipPosition: 'top',
  },
];

export default function BedroomStudio() {
  const [isMaximized, setIsMaximized] = useState(false);

  // Smooth scroll handler
  const handleNavigate = useCallback((e, href) => {
    e.preventDefault();
    if (isMaximized) {
      setIsMaximized(false);
    }
    let target = document.querySelector(href);
    if (!target && (href === '#showcase' || href === '#garden')) {
      target = document.querySelector('#showcase') || document.querySelector('#garden');
    }
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', href);
    }
  }, [isMaximized]);

  // Handle escape key to close maximized view
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isMaximized) {
        setIsMaximized(false);
      }
    };
    if (isMaximized) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMaximized]);

  const renderHotspots = () => (
    HOTSPOTS.map((hs) => (
      <a
        key={hs.id}
        href={hs.href}
        aria-label={hs.ariaLabel}
        onClick={(e) => handleNavigate(e, hs.href)}
        className="room-hotspot absolute rounded-sm border-2 border-transparent hover:border-primary/80 hover:bg-primary/10 hover:shadow-[0_0_16px_rgba(244,114,182,0.45)] focus-visible:border-primary/90 focus-visible:bg-primary/15 focus-visible:outline-none transition-all duration-150 z-20 cursor-pointer"
        style={hs.style}
        tabIndex={0}
      >
        <span
          className={`hotspot-tip pointer-events-none absolute px-2.5 py-1 rounded-xs bg-[#120E24]/95 border border-primary/50 font-label text-[11px] text-primary shadow-pixel tracking-wider whitespace-nowrap opacity-0 transition-opacity duration-150 flex items-center gap-1 ${hs.tipPosition === 'bottom'
            ? '-bottom-8 left-1/2 -translate-x-1/2'
            : '-top-8 left-1/2 -translate-x-1/2'
            }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent-pink animate-pulse" />
          {hs.tipText}
        </span>
      </a>
    ))
  );

  return (
    <div className="flex flex-col gap-2.5 sm:gap-3">
      {/* ── Prominent Top Instruction Banner ── */}
      <div className="w-full max-w-[560px] mx-auto flex items-center justify-between px-3.5 py-2 rounded-sm bg-[#150D2D]/95 border border-primary/40 shadow-pixel-sm">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-accent-pink animate-pulse shadow-[0_0_8px_#F472B6]" />
          <span className="font-label text-[13px] sm:text-[14px] font-bold text-accent-pink tracking-wider uppercase">
            EXPLORE THE STUDIO
          </span>
        </div>
        <span className="font-label text-[10px] sm:text-[10.5px] text-primary/90 uppercase tracking-widest bg-primary/10 px-2 py-0.5 rounded-xs border border-primary/25">
          ✦ INTERACTIVE
        </span>
      </div>

      {/* ── Standard Room Container (Hero Column — Visibly Enlarged & Spacious) ── */}
      <div className="relative w-full aspect-square max-w-[560px] mx-auto rounded-md overflow-hidden border border-outline shadow-pixel bg-[#0E0A1C] group">
        {/* Original Reference Bedroom Studio Artwork */}
        <img
          src={bedroomImg}
          alt="Isometric pixel-art developer bedroom studio with neon moon, desk, computer, telescope, window, toolbox and sleeping cat"
          className="w-full h-full object-contain block select-none pixel-art"
          draggable="false"
        />

        {/* Atmosphere neon glow overlay (subtle) */}
        <div
          className="room-neon-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(244,114,182,0.12) 0%, transparent 65%)',
          }}
          aria-hidden="true"
        />

        {/* Interactive Clickable Hotspots */}
        {renderHotspots()}

        {/* Maximize Button */}
        <button
          type="button"
          onClick={() => setIsMaximized(true)}
          aria-label="Maximize room illustration"
          title="Maximize artwork"
          className="absolute top-2.5 right-2.5 z-30 p-1.5 rounded-xs bg-[#0b0417]/85 border border-outline hover:border-primary/80 hover:text-primary text-on-surface-variant backdrop-blur-xs shadow-pixel transition-colors flex items-center justify-center cursor-pointer"
        >
          <svg
            className="w-4 h-4 fill-none stroke-current stroke-2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
          </svg>
        </button>
      </div>

      {/* ── Studio Navigation Hotspot Guide ── */}
      <div className="w-full max-w-[560px] mx-auto p-2.5 sm:p-3 rounded-sm bg-[#120B24] border border-outline shadow-pixel-sm flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <span className="font-label text-[11px] sm:text-[12.5px] text-accent-pink uppercase font-bold tracking-wider flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-pink animate-pulse shrink-0" />
            EXPLORE THE STUDIO
          </span>
          <span className="font-label text-[9.5px] sm:text-[10.5px] text-[#DDD4F2] uppercase tracking-wider font-medium">
            CLICK OBJECTS TO NAVIGATE
          </span>
        </div>
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 gap-2 pt-1 border-t border-outline-variant/60">
          <a
            href="#projects"
            onClick={(e) => handleNavigate(e, '#projects')}
            className="px-2.5 py-1.5 rounded-xs bg-[#0B0517] border border-outline hover:border-primary/70 text-on-surface-variant hover:text-on-surface font-label text-[11px] sm:text-[11.5px] transition-colors flex items-center gap-1.5 whitespace-nowrap min-w-0"
            title="Navigate to Projects"
          >
            <span className="shrink-0">💻</span>
            <span>Computer → Projects</span>
          </a>
          <a
            href="#about"
            onClick={(e) => handleNavigate(e, '#about')}
            className="px-2.5 py-1.5 rounded-xs bg-[#0B0517] border border-outline hover:border-primary/70 text-on-surface-variant hover:text-on-surface font-label text-[11px] sm:text-[11.5px] transition-colors flex items-center gap-1.5 whitespace-nowrap min-w-0"
            title="Navigate to About Me"
          >
            <span className="shrink-0">🪑</span>
            <span>Desk Chair → About</span>
          </a>
          <a
            href="#journey"
            onClick={(e) => handleNavigate(e, '#journey')}
            className="px-2.5 py-1.5 rounded-xs bg-[#0B0517] border border-outline hover:border-primary/70 text-on-surface-variant hover:text-on-surface font-label text-[11px] sm:text-[11.5px] transition-colors flex items-center gap-1.5 whitespace-nowrap min-w-0"
            title="Navigate to Journey"
          >
            <span className="shrink-0">🔭</span>
            <span>Telescope → Journey</span>
          </a>
          <a
            href="#showcase"
            onClick={(e) => handleNavigate(e, '#showcase')}
            className="px-2.5 py-1.5 rounded-xs bg-[#0B0517] border border-outline hover:border-primary/70 text-on-surface-variant hover:text-on-surface font-label text-[11px] sm:text-[11.5px] transition-colors flex items-center gap-1.5 whitespace-nowrap min-w-0"
            title="Navigate to Showcase"
          >
            <span className="shrink-0">🌌</span>
            <span>Window → Showcase</span>
          </a>
          <a
            href="#technologies"
            onClick={(e) => handleNavigate(e, '#technologies')}
            className="px-2.5 py-1.5 rounded-xs bg-[#0B0517] border border-outline hover:border-primary/70 text-on-surface-variant hover:text-on-surface font-label text-[11px] sm:text-[11.5px] transition-colors flex items-center gap-1.5 whitespace-nowrap min-w-0"
            title="Navigate to Technologies"
          >
            <span className="shrink-0">📚</span>
            <span>Bookshelf → Tech</span>
          </a>
          <a
            href="#technologies"
            onClick={(e) => handleNavigate(e, '#technologies')}
            className="px-2.5 py-1.5 rounded-xs bg-[#0B0517] border border-outline hover:border-primary/70 text-on-surface-variant hover:text-on-surface font-label text-[11px] sm:text-[11.5px] transition-colors flex items-center gap-1.5 whitespace-nowrap min-w-0"
            title="Navigate to Technologies"
          >
            <span className="shrink-0">🧰</span>
            <span>Toolbox → Tech</span>
          </a>
        </div>
      </div>

      {/* ── Maximize Modal Overlay ── */}
      {isMaximized && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0816]/90 backdrop-blur-md p-4 sm:p-8 animate-fade-in"
          onClick={() => setIsMaximized(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Maximized Bedroom Studio View"
        >
          {/* Inner Room Container preserving 1:1 ratio */}
          <div
            className="relative aspect-square max-h-[85vh] max-w-[85vh] w-full rounded-md overflow-hidden border border-primary/40 shadow-[0_0_30px_rgba(216,180,254,0.2)] bg-[#0E0A1C] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-full">
              <img
                src={bedroomImg}
                alt="Isometric pixel-art developer bedroom studio (maximized view)"
                className="w-full h-full object-contain block select-none pixel-art"
                draggable="false"
              />

              {/* Clickable Hotspots inside Maximized View */}
              {renderHotspots()}

              {/* Close / Restore Button */}
              <button
                type="button"
                onClick={() => setIsMaximized(false)}
                aria-label="Close maximized view"
                title="Close (Esc)"
                className="absolute top-3 right-3 z-30 p-2 rounded-xs bg-[#0b0417]/90 border border-outline hover:border-accent-pink hover:text-accent-pink text-on-surface-variant backdrop-blur-xs shadow-pixel transition-colors flex items-center gap-1 font-label text-[11px] uppercase cursor-pointer"
              >
                <svg
                  className="w-4 h-4 fill-none stroke-current stroke-2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span className="hidden sm:inline">CLOSE [ESC]</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
