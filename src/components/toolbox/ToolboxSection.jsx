import { TECHNOLOGIES } from '../../data/siteData';
import { TechLogo } from './TechLogos';

export default function ToolboxSection() {
  return (
    <section id="technologies" className="flex flex-col gap-gutter-lg pt-4 scroll-mt-20">
      {/* ── Section Header ── */}
      <header className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-sm text-accent-pink uppercase tracking-widest">
          SECTION 05 // TOOLBOX
        </span>
        <h2 className="font-headline text-headline-lg text-on-surface">
          Technologies
        </h2>
      </header>

      {/* ── Grid of Technology Categories (3x2 Balanced Layout) ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
        {TECHNOLOGIES.map((grp) => (
          <div
            key={grp.title}
            className="rounded bg-[#130A26] border border-outline p-3.5 sm:p-4 flex flex-col gap-2.5 shadow-pixel-sm hover:border-primary/40 transition-colors"
          >
            {/* Category Header */}
            <div className="flex items-center justify-between border-b border-outline-variant/60 pb-2">
              <span className="font-title text-body-sm font-bold text-on-surface flex items-center gap-2">
                <span className={`material-symbols-outlined text-body-md ${grp.iconColor}`}>
                  {grp.icon}
                </span>
                {grp.title}
              </span>
              <span className="font-label text-[9.5px] text-on-surface-variant uppercase tracking-widest font-semibold">
                {grp.subtitle}
              </span>
            </div>

            {/* Technology Items directly below header (compact, aligned, zero awkward empty gap) */}
            <div className="flex flex-wrap gap-1.5">
              {grp.items.map((item) => (
                <div
                  key={item.name}
                  title={item.name}
                  className="px-2 py-1 rounded-xs bg-[#0B0517] border border-outline hover:border-primary/60 hover:bg-[#1A0E33] transition-all duration-150 flex items-center gap-2 select-none group cursor-default"
                >
                  <TechLogo name={item.name} className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="font-label text-label-xs text-on-surface font-medium whitespace-nowrap group-hover:text-[#FFFFFF] transition-colors">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
