import { JOURNEY_MILESTONES } from '../../data/siteData';

export default function JourneySection() {
  return (
    <section id="journey" className="flex flex-col gap-gutter-lg scroll-mt-20">
      <header className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-sm text-accent-pink uppercase tracking-widest">
          SECTION 03 // EXPERIENCE
        </span>
        <h2 className="font-headline text-headline-lg text-on-surface">
          Journey &amp; Experience{' '}
          <svg className="inline-block w-6 h-6 pixel-art align-middle -mt-1" viewBox="0 0 12 12" aria-hidden="true">
            <rect x="2" y="1" width="1" height="10" fill="#A99BC8" />
            <rect x="3" y="1" width="6" height="4" fill="#FB7185" />
            <rect x="7" y="2" width="3" height="3" fill="#F472B6" />
          </svg>
        </h2>
      </header>

      {/* Vertical Timeline */}
      <div className="relative pl-gutter-xl flex flex-col gap-gutter-lg">
        {/* Timeline Rail */}
        <div className="absolute left-3 top-4 bottom-4 w-px bg-outline" aria-hidden="true" />

        {JOURNEY_MILESTONES.map((item) => (
          <div key={item.id} className="relative">
            <span
              className="absolute -left-7 top-6 w-3 h-3 rounded-xs bg-accent-pink border-2 border-surface shadow-[0_0_8px_rgba(244,114,182,0.6)]"
              aria-hidden="true"
            />
            <article className="rounded bg-surface-container border border-outline p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-accent-pink uppercase font-bold tracking-wider">
                  {item.tag}
                </span>
                <span className="px-3 py-1 rounded-xs bg-[#240F3E] border border-accent-pink/60 font-label text-[12px] sm:text-[13px] font-bold text-accent-pink uppercase tracking-wider shadow-sm">
                  {item.period}
                </span>
              </div>

              <h3 className="font-headline text-headline-md text-on-surface">
                {item.title}
              </h3>

              <p className="font-body text-body-md text-on-surface-variant text-pretty leading-relaxed">
                {item.description}
              </p>

              {/* Responsibilities & Contributions Bullets */}
              {item.bullets?.length > 0 && (
                <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-outline-variant/70">
                  <span className="font-label text-[11px] text-accent-cyan uppercase tracking-wider mb-1">
                    KEY RESPONSIBILITIES &amp; CONTRIBUTIONS:
                  </span>
                  <ul className="flex flex-col gap-1.5 font-body text-body-sm sm:text-body-md text-on-surface-variant leading-relaxed">
                    {item.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-primary font-label text-xs mt-0.5 select-none">▸</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies Used */}
              <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs border-t border-outline-variant/70">
                {item.tech?.map((t) => (
                  <span
                    key={t}
                    className="px-gutter-sm py-gutter-xs rounded-xs bg-surface-container-low border border-outline font-label text-label-sm text-on-surface uppercase tracking-wider"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
