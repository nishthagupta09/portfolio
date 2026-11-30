import { useState } from 'react';
import { useAtmosphere } from '../../context/AtmosphereContext';
import { PERSONAL } from '../../data/siteData';

const NAV_LINKS = [
  { label: 'ABOUT', href: '#about' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'JOURNEY', href: '#journey' },
  { label: 'SHOWCASE', href: '#showcase' },
  { label: 'TECHNOLOGIES', href: '#technologies' },
];

export default function Navbar() {
  const { lightsOn, toggle } = useAtmosphere();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-surface/95 border-b border-outline">
      <div className="max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg h-14 flex items-center justify-between gap-gutter-md">
        {/* Brand */}
        <a href="#top" className="flex items-center gap-gutter-sm group">
          <span className="w-6 h-6 rounded-xs bg-accent-pink/20 border border-accent-pink flex items-center justify-center">
            <span className="w-2.5 h-2.5 bg-accent-pink rounded-xs" />
          </span>
          <span className="font-headline text-body-md font-bold text-on-surface group-hover:text-primary transition-colors duration-state-change">
            Nishtha Gupta
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-pink" />
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-gutter-lg" aria-label="Primary navigation">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-[14.5px] sm:text-[15px] text-on-surface-variant hover:text-on-surface uppercase transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Top-Right Actions */}
        <div className="flex items-center gap-gutter-sm">
          {/* Resume button placed immediately left of Say Hello */}
          <a
            href={PERSONAL.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="navbar-resume-btn"
            className="hidden sm:inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-xs bg-surface-container border border-outline text-on-surface font-label text-label-sm uppercase hover:border-primary/60 hover:text-primary transition-colors duration-state-change active:scale-95"
          >
            <span className="material-symbols-outlined text-label-md" aria-hidden="true">description</span>
            RESUME
          </a>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-xs bg-primary text-on-primary font-label text-label-sm uppercase font-bold hover:bg-primary/90 transition-colors duration-state-change active:scale-95"
          >
            SAY HELLO
          </a>

          {/* Mobile hamburger button */}
          <button
            type="button"
            className="md:hidden p-1 text-on-surface-variant hover:text-on-surface"
            onClick={() => setMobileMenuOpen(prev => !prev)}
            aria-label="Toggle mobile navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className="material-symbols-outlined text-title-md">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-outline bg-surface-container px-gutter-md py-gutter-md flex flex-col gap-gutter-sm">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-label text-[14.5px] text-on-surface-variant hover:text-primary uppercase py-1"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 flex flex-col gap-2 border-t border-outline/60 mt-1">
            <a
              href={PERSONAL.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-xs bg-surface-container-high border border-outline text-on-surface font-label text-label-sm uppercase hover:border-primary/60 hover:text-primary transition-colors text-center"
            >
              <span className="material-symbols-outlined text-label-md" aria-hidden="true">description</span>
              RESUME ↗
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-xs bg-primary text-on-primary font-label text-label-sm uppercase font-bold hover:bg-primary/90 transition-colors text-center"
            >
              SAY HELLO
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
