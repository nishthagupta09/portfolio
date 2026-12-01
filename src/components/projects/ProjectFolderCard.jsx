import { useRef } from 'react';

export default function ProjectFolderCard({
  project,
  index,
  total,
  isActive,
  isMobileTabView = false,
  tabs = null,
  onSelectTab,
  onOpenCaseStudy,
  onTabClick,
}) {
  const tabWidthPercent = 100 / Math.max(1, total);
  const mobileTabRefs = useRef([]);

  const handleMobileTabKeyDown = (e, tabIdx) => {
    if (!tabs?.length) return;
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (tabIdx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIdx = (tabIdx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = tabs.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      onSelectTab?.(nextIdx);
      mobileTabRefs.current[nextIdx]?.focus();
    }
  };

  // Seamless top corner radius matching active tab position
  const cardTopRadiusClass = isMobileTabView
    ? index === 0
      ? 'rounded-tl-none rounded-tr-md'
      : index === total - 1
      ? 'rounded-tl-md rounded-tr-none'
      : 'rounded-t-md'
    : index === 0
    ? 'rounded-tr-md'
    : 'rounded-t-none';

  return (
    <article
      data-project={project.id}
      className="relative w-full flex flex-col group select-none"
    >
      {/* ── Folder Tab Rail ── */}
      {isMobileTabView && tabs?.length > 0 ? (
        /* Mobile Browser-Style 4-Tab Bar */
        <div
          role="tablist"
          aria-label="Project folders"
          className="relative z-20 grid grid-cols-4 gap-1 w-full items-end"
        >
          {tabs.map((tabProj, tabIdx) => {
            const isTabActive = tabIdx === index;
            return (
              <button
                key={tabProj.id}
                ref={(el) => {
                  mobileTabRefs.current[tabIdx] = el;
                }}
                id={`mobile-project-tab-${tabIdx}`}
                type="button"
                role="tab"
                aria-selected={isTabActive}
                aria-controls="mobile-project-tabpanel"
                tabIndex={isTabActive ? 0 : -1}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectTab?.(tabIdx);
                }}
                onKeyDown={(e) => handleMobileTabKeyDown(e, tabIdx)}
                style={{ touchAction: 'manipulation' }}
                className={`
                  relative px-2 flex items-center justify-between gap-1
                  rounded-t-sm font-label text-[11px] tracking-wider uppercase
                  transition-colors duration-150 select-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary
                  ${isTabActive
                    ? 'h-10 bg-[#170E30] text-[#F3EEFF] border-t-2 border-x-2 border-b-0 border-primary/80 -mb-[1px] pb-[1px] shadow-[0_-4px_14px_rgba(244,114,182,0.28)] z-30 font-bold'
                    : 'h-9 bg-[#0B0616] text-on-surface-variant/65 hover:text-primary hover:bg-[#120926] border-t border-x border-b-0 border-outline-variant/60 z-10'
                  }
                `}
                title={`View ${tabProj.title}`}
              >
                <span className="flex items-center gap-1.5 min-w-0">
                  <span
                    className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors duration-150 ${
                      isTabActive
                        ? 'bg-accent-pink shadow-[0_0_8px_#F472B6] animate-pulse'
                        : 'bg-outline'
                    }`}
                  />
                  <span className="font-bold">0{tabIdx + 1}</span>
                </span>

                {tabProj.status === 'UNDER DEVELOPMENT' && (
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-accent-amber animate-pulse flex-shrink-0"
                    title="Under Development"
                  />
                )}
              </button>
            );
          })}
        </div>
      ) : (
        /* Desktop 1/4 Cut Folder Tab Rail */
        <div className="relative w-full h-9 sm:h-10">
          {/* Flat folder edge behind/beside the protruding tab */}
          <div className="absolute bottom-0 inset-x-0 h-[1px] bg-outline-variant/60" />

          {/* Protruding Folder Tab in its designated 1/4 horizontal slot */}
          <button
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onTabClick?.(index)}
            style={{
              left: `${index * tabWidthPercent}%`,
              width: `calc(${tabWidthPercent}% - 4px)`,
            }}
            className={`
              absolute bottom-0 h-9 sm:h-10 px-1.5 sm:px-3 flex items-center justify-between gap-1 sm:gap-2
              rounded-t-sm sm:rounded-t-md font-label text-[9px] sm:text-[11px] tracking-wider uppercase
              cursor-pointer transition-all duration-200 select-none
              ${isActive
                ? 'bg-[#170E30] text-[#F3EEFF] border-t-2 border-x-2 border-b-0 border-primary shadow-[0_-4px_16px_rgba(244,114,182,0.35)] z-20 font-bold'
                : 'bg-[#0E071A] text-on-surface-variant/70 hover:text-primary hover:bg-[#130926] border-t border-x border-b-0 border-outline-variant/70 z-10'
              }
            `}
            title={`Jump to ${project.title}`}
          >
            <div className="flex items-center gap-1 sm:gap-1.5 min-w-0 truncate">
              <span
                className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'bg-accent-pink shadow-[0_0_8px_#F472B6] animate-pulse'
                    : 'bg-outline'
                }`}
              />
              <span className="truncate hidden sm:inline">
                0{index + 1} // {project.tabName || project.title}
              </span>
              <span className="truncate sm:hidden font-bold">
                0{index + 1}
              </span>
            </div>

            {project.status === 'UNDER DEVELOPMENT' && (
              <span
                className="w-1.5 h-1.5 rounded-full bg-accent-amber animate-pulse flex-shrink-0"
                title="Under Development"
              />
            )}
          </button>
        </div>
      )}

      {/* ── Main Folder Card Body ── */}
      <div
        role={isMobileTabView ? 'tabpanel' : undefined}
        id={isMobileTabView ? 'mobile-project-tabpanel' : undefined}
        aria-labelledby={isMobileTabView ? `mobile-project-tab-${index}` : undefined}
        className={`
          relative w-full rounded-b-md ${cardTopRadiusClass}
          bg-[#120A24] border transition-all duration-300 overflow-hidden flex flex-col
          ${isActive
            ? 'border-primary/70 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_24px_rgba(244,114,182,0.18)]'
            : 'border-outline shadow-[0_10px_30px_rgba(0,0,0,0.65)]'
          }
        `}
      >
        {/* ── Folder Subheader Bar ── */}
        <div className="flex items-center justify-between px-3 sm:px-5 py-2 bg-[#170E30] border-b border-outline-variant/80">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-label text-[10px] sm:text-[11px] text-accent-pink tracking-wider">
              FOLDER 0{index + 1} // 0{total}
            </span>
            <span className="text-outline-variant font-label text-[10px]">|</span>
            <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-wide">
              {project.category || project.tag?.split('//')[0]?.trim() || 'PROJECT'}
            </span>
            {project.period && (
              <>
                <span className="text-outline-variant font-label text-[10px] hidden sm:inline">|</span>
                <span className="font-label text-[10px] text-on-surface-variant/80 uppercase tracking-wide hidden sm:inline">
                  {project.period}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            {project.status === 'UNDER DEVELOPMENT' && (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-xs bg-accent-amber/15 border border-accent-amber/60 text-accent-amber font-label text-[9px] sm:text-[10px] tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-amber animate-pulse" />
                UNDER DEVELOPMENT
              </span>
            )}

            {project.id === 'retrace' && project.isHackathonPrototype && (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-xs bg-accent-cyan/15 border border-accent-cyan/60 text-accent-cyan font-label text-[9px] sm:text-[10px] tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
                HACKATHON PROTOTYPE
              </span>
            )}
          </div>
        </div>

        {/* ── Folder Content Body ── */}
        <div className="p-4 sm:p-5 lg:p-6 flex flex-col lg:flex-row gap-5 lg:gap-6 items-stretch">
          {/* Left: Illustration Container */}
          <div className="w-full lg:w-[46%] flex-shrink-0 flex flex-col gap-3">
            <div className="relative w-full aspect-[16/9] rounded-sm bg-[#090514] border border-outline-variant overflow-hidden shadow-inner group/img">
              <img
                src={project.image}
                alt={`Pixel-art project banner for ${project.title} showing system architecture illustration`}
                className="absolute inset-0 w-full h-full object-cover block select-none pixel-art"
                loading="eager"
              />
              <div className="pointer-events-none absolute inset-0 border border-primary/10 rounded-sm" />
            </div>

            {/* Metrics Strip (Only rendered when project.metrics is present — RoomEase status only) */}
            {project.metrics?.length > 0 && (
              <div className="flex flex-wrap items-center gap-4 px-3 py-2 rounded-xs bg-[#0C061A] border border-outline-variant/60">
                {project.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col gap-0.5">
                    <span
                      className={`font-label text-label-xs sm:text-label-sm font-bold ${
                        m.accent || 'text-accent-pink'
                      }`}
                    >
                      {m.value}
                    </span>
                    <span className="font-label text-[9px] text-on-surface-variant uppercase tracking-wider">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Project Information & Details */}
          <div className="w-full lg:w-[54%] flex flex-col justify-between gap-3">
            <div className="flex flex-col gap-2.5">
              {/* Project Title & Category */}
              <div className="flex flex-col gap-0.5">
                <h3 className="font-headline text-headline-md sm:text-headline-lg text-on-surface leading-tight">
                  {project.title}
                </h3>
                <span className="font-label text-[10px] text-accent-pink uppercase tracking-widest">
                  {project.category}
                </span>
              </div>

              {/* Description */}
              <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                {project.desc}
              </p>

              {/* Accuracy / Status Disclaimer Note if present (Retrace prototype only) */}
              {project.id === 'retrace' && project.prototypeNote && (
                <div className="px-2.5 py-1.5 rounded-xs bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan font-body text-[11px] leading-snug">
                  <span className="font-bold">Prototype Notice:</span> {project.prototypeNote}
                </div>
              )}

              {/* Tech Stack Badges */}
              {project.stack?.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {project.stack.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-xs bg-[#0E071A] border border-outline font-label text-[9.5px] text-on-surface-variant uppercase tracking-wider"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}

              {/* ── Key Features List (Full visibility, no internal scroll) ── */}
              {project.keyAchievements?.length > 0 && (
                <div className="flex flex-col gap-1.5 pt-2 border-t border-outline-variant/70">
                  <span className="font-label text-[10px] text-primary uppercase tracking-wider font-bold">
                    Key Features
                  </span>
                  <ul className="flex flex-col gap-1 font-body text-body-xs text-on-surface-variant">
                    {project.keyAchievements.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-1.5 leading-snug">
                        <span className="text-accent-pink shrink-0 font-bold">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* ── Action Buttons Row ── */}
            <div className={`relative z-10 flex items-center justify-between flex-wrap border-t border-outline-variant/70 ${isMobileTabView ? 'gap-3 pt-3.5' : 'gap-2 pt-3'}`}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenCaseStudy(project.id);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xs bg-primary/15 border border-primary/60 hover:bg-primary/25 hover:border-primary text-primary font-label text-label-sm uppercase font-bold tracking-wider transition-all duration-150 cursor-pointer shadow-pixel-sm active:scale-95 ${isMobileTabView ? 'px-3.5 py-2' : 'px-3 py-1.5'}`}
              >
                <span>CASE STUDY</span>
                <span className="text-accent-pink">→</span>
              </button>

              <div className={`flex items-center flex-wrap ${isMobileTabView ? 'gap-2.5' : 'gap-2'}`}>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-xs bg-accent-green/15 border border-accent-green/60 text-accent-green hover:bg-accent-green/25 font-label text-label-xs uppercase font-bold tracking-wider transition-all ${isMobileTabView ? 'px-3 py-2' : 'px-2.5 py-1'}`}
                  >
                    <span>LIVE DEMO</span>
                    <span className="text-[10px]">↗</span>
                  </a>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 font-label text-label-xs text-on-surface-variant hover:text-on-surface uppercase tracking-wider transition-colors rounded-xs border border-outline hover:border-outline-variant ${isMobileTabView ? 'px-3 py-2' : 'px-2 py-1'}`}
                  >
                    <span>CODE</span>
                    <span className="text-[10px]">↗</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
