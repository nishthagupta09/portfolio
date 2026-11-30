import { PERSONAL, EDUCATION, ABOUT_FOCUS } from '../../data/siteData';
import portraitImg from '../../assets/images/portrait.jpg';

export default function AboutSection() {
  return (
    <section id="about" className="flex flex-col gap-gutter-lg scroll-mt-20">
      {/* ── Section Header ── */}
      <header className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-sm text-accent-pink uppercase tracking-widest">
          SECTION 01 // PROFILE
        </span>
        <h2 className="font-headline text-headline-lg text-on-surface">
          About Me
        </h2>
        <p className="font-body text-[17.5px] sm:text-[18px] text-on-surface-variant">
          Building and learning
        </p>
      </header>

      {/* ── Bio with Profile Frame (Left: Photo Container, Right: Introduction) ── */}
      <div className="rounded bg-surface-container border border-outline p-gutter-md sm:p-gutter-lg flex flex-col md:flex-row gap-gutter-lg items-start">
        {/* Left: Pixel-Art Framed Profile Photograph Area */}
        <div className="w-40 sm:w-48 md:w-52 aspect-square rounded-sm bg-[#150F2A] border border-primary/50 shadow-pixel p-1.5 flex flex-col items-center justify-center relative overflow-hidden group flex-shrink-0 mx-auto md:mx-0">
          <div className="w-full h-full rounded-xs bg-[#0E081D] border border-outline-variant relative overflow-hidden">
            <img
              src={portraitImg}
              alt="Pixel-art portrait of Nishtha Gupta coding at her laptop"
              className="w-full h-full object-cover block select-none pixel-art"
              loading="lazy"
            />
            {/* Subtle retro frame accents */}
            <div className="pointer-events-none absolute inset-0 border border-primary/20" />
            <span className="absolute top-1.5 left-1.5 w-1.5 h-1.5 bg-accent-pink/70 rounded-full shadow-[0_0_6px_#F472B6]" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-accent-pink/70 rounded-full shadow-[0_0_6px_#F472B6]" />
            <span className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 bg-accent-pink/70 rounded-full shadow-[0_0_6px_#F472B6]" />
            <span className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 bg-accent-pink/70 rounded-full shadow-[0_0_6px_#F472B6]" />
          </div>
        </div>

        {/* Right: Conversational Narrative Introduction (Slightly increased typography ~2-3px) */}
        <div className="flex-1 flex flex-col gap-gutter-md font-body text-[17px] sm:text-[17.5px] text-[#DDD4F2] leading-relaxed text-pretty">
          {PERSONAL.bio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>

      {/* ── 2 Balanced Cards: Education & Current Learning Goals (Typography increased ~2-3px) ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
        {/* Education Card */}
        <div className="rounded bg-surface-container border border-outline p-gutter-md sm:p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-xs mb-gutter-xs">
              <span className="material-symbols-outlined text-primary text-title-md">school</span>
              <span className="font-label text-label-sm sm:text-[13.5px] text-on-surface-variant uppercase">Education</span>
            </div>
            <h3 className="font-headline text-[1.35rem] sm:text-[1.55rem] text-on-surface leading-snug">
              {EDUCATION.degree}
            </h3>
            <p className="font-body text-[17px] text-on-surface font-medium">
              {EDUCATION.university}
            </p>
            <p className="font-body text-[15.5px] text-on-surface-variant">
              {EDUCATION.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-outline-variant/70">
            <span className="font-label text-[15.5px] sm:text-[16px] text-on-surface-variant">{EDUCATION.timeline}</span>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label text-[15.5px] sm:text-[16px] text-accent-gold font-bold px-2 py-0.5 rounded-xs bg-accent-gold/10 border border-accent-gold/30 whitespace-nowrap">
                CGPA: {EDUCATION.cgpa}
              </span>
              <span className="font-label text-[14px] sm:text-[14.5px] text-on-surface-variant whitespace-nowrap">
                ({EDUCATION.cgpaNote})
              </span>
            </div>
          </div>
        </div>

        {/* Current Learning Goals Card */}
        <div className="rounded bg-surface-container border border-outline p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <header className="flex items-center justify-between gap-gutter-sm mb-gutter-xs">
              <div className="flex items-center gap-gutter-xs">
                <span className="material-symbols-outlined text-accent-cyan text-title-md">rocket_launch</span>
                <span className="font-label text-label-sm sm:text-[13.5px] text-on-surface-variant uppercase">Current Learning Goals</span>
              </div>
              <span className="font-label text-[13px] text-accent-cyan px-gutter-xs py-gutter-xxs rounded-xs border border-accent-cyan/30 bg-accent-cyan/10">
                ACTIVE
              </span>
            </header>
            <ul className="flex flex-col gap-gutter-xs pt-1">
              {ABOUT_FOCUS.learningGoals.map((g) => (
                <li key={g} className="flex items-start gap-gutter-xs">
                  <span className="text-accent-pink font-label text-[16px] mt-0.5">▸</span>
                  <span className="font-body text-[16.5px] sm:text-[17px] text-on-surface-variant leading-snug">{g}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
