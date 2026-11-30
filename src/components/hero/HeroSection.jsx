import BedroomStudio from './BedroomStudio';
import { PERSONAL } from '../../data/siteData';

export default function HeroSection() {
  return (
    <section id="hero" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center relative">
      {/* ── Left Column: Deep plum / dark violet card with distinct contrast against light lavender background ── */}
      <div className="lg:col-span-5 flex flex-col gap-gutter-lg p-5 sm:p-6 lg:p-7 rounded bg-[#120624] border border-[#4E247E] shadow-[0_12px_40px_rgba(7,2,16,0.85)] backdrop-blur-md">
        {/* Headline — solid vibrant pink with soft neon glow */}
        <h1
          className="font-display text-4xl sm:text-5xl lg:text-[50px] xl:text-[54px] font-bold leading-[1.15] tracking-tight text-balance text-[#FF4FA3]"
          style={{
            textShadow: '0 0 10px rgba(255, 79, 163, 0.65), 0 0 24px rgba(255, 79, 163, 0.35)',
          }}
        >
          Hey, I'm Nishtha!
        </h1>

        {/* Subtitle / Tagline */}
        <p className="font-body text-body-lg text-[#F8F5FF] leading-relaxed max-w-md">
          {PERSONAL.tagline}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <a
            href="#projects"
            className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-sm bg-primary text-on-primary font-label text-label-sm uppercase font-bold hover:bg-primary/90 transition-colors shadow-pixel active:scale-95"
          >
            EXPLORE WORK ↓
          </a>
          <a
            href={PERSONAL.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="resume-hero-btn"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-sm bg-surface-container border border-outline text-on-surface font-label text-label-sm uppercase hover:border-primary/60 hover:text-primary transition-colors active:scale-95"
          >
            <span className="material-symbols-outlined text-label-md">description</span>
            MY RESUME ↗
          </a>
        </div>

        {/* Social Links — Prominent Authentic Brand Boxes */}
        <div className="flex items-center gap-gutter-sm pt-gutter-xs">
          {/* X */}
          <a
            href={PERSONAL.x}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (formerly Twitter) profile placeholder"
            title="X (formerly Twitter)"
            className="w-11 h-11 rounded-sm bg-surface-container border border-outline hover:border-primary/70 hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-all duration-state-change group active:scale-95"
          >
            <svg className="w-4 h-4 fill-current group-hover:scale-105 transition-transform" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href={PERSONAL.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nishtha Gupta LinkedIn profile"
            title="LinkedIn"
            className="w-11 h-11 rounded-sm bg-surface-container border border-outline hover:border-tertiary/70 hover:bg-surface-container-high text-on-surface-variant hover:text-tertiary flex items-center justify-center transition-all duration-state-change group active:scale-95"
          >
            <svg className="w-4 h-4 fill-current group-hover:scale-105 transition-transform" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </a>

          {/* Email */}
          <a
            href={`mailto:${PERSONAL.email}`}
            aria-label={`Send email to ${PERSONAL.email}`}
            title="Email"
            className="w-11 h-11 rounded-sm bg-surface-container border border-outline hover:border-secondary/70 hover:bg-surface-container-high text-on-surface-variant hover:text-secondary flex items-center justify-center transition-all duration-state-change group active:scale-95"
          >
            <svg className="w-4 h-4 fill-current group-hover:scale-105 transition-transform" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
          </a>
        </div>
      </div>

      {/* ── Right Column: Bedroom Studio (Preserved with hotspots & maximize) ── */}
      <div className="lg:col-span-7">
        <BedroomStudio />
      </div>
    </section>
  );
}
