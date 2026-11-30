import { useState, useEffect, useRef, useCallback } from 'react';
import { CASE_STUDIES } from '../../data/siteData';

const TABS = [
  { id: 'overview', label: '01 OVERVIEW' },
  { id: 'architecture', label: '02 ARCHITECTURE' },
  { id: 'outcomes', label: '03 LEARNING OUTCOMES' },
];

const PROJECT_ORDER = ['gateflow', 'readme', 'retrace', 'roomease'];

export default function CaseStudyModal({ projectId, onClose, onNavigate }) {
  const [activeTab, setActiveTab] = useState('overview');
  const modalRef = useRef(null);

  const currentIndex = PROJECT_ORDER.indexOf(projectId);
  const project = CASE_STUDIES[projectId] || CASE_STUDIES['gateflow'];

  // Reset tab on project change
  useEffect(() => {
    setActiveTab('overview');
  }, [projectId]);

  const navigatePrev = useCallback(() => {
    if (currentIndex > 0) {
      onNavigate(PROJECT_ORDER[currentIndex - 1]);
    }
  }, [currentIndex, onNavigate]);

  const navigateNext = useCallback(() => {
    if (currentIndex < PROJECT_ORDER.length - 1) {
      onNavigate(PROJECT_ORDER[currentIndex + 1]);
    }
  }, [currentIndex, onNavigate]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') navigatePrev();
      if (e.key === 'ArrowRight') navigateNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, navigatePrev, navigateNext]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // Trap focus
  useEffect(() => {
    const focusable = modalRef.current?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable?.length) {
      focusable[0].focus();
    }
  }, [projectId]);

  if (!project) return null;

  const currentTabContent = project.tabs?.[activeTab] || project.tabs?.overview || {
    heading: 'OVERVIEW',
    body: project.desc,
    bullets: [],
  };

  return (
    <div
      id="case-study-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-surface/90 backdrop-blur-sm p-gutter-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="w-full max-w-2xl rounded bg-surface-container border border-primary shadow-2xl p-gutter-lg flex flex-col gap-gutter-md my-auto"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-xs">
            <span
              id="modal-tag"
              className="font-label text-label-sm text-accent-pink uppercase px-gutter-sm py-gutter-xs rounded-xs bg-surface-container-high border border-accent-pink/40"
            >
              {project.category || project.tag || 'CASE STUDY'}
            </span>
            <span
              id="modal-meta"
              className="font-label text-label-sm text-on-surface-variant uppercase px-gutter-sm py-gutter-xs rounded-xs bg-surface-container-low border border-outline"
            >
              {project.period || project.meta || 'ENGINEERING EXHIBIT'}
            </span>
            {project.status === 'UNDER DEVELOPMENT' && (
              <span className="font-label text-label-xs text-accent-amber uppercase px-2 py-0.5 rounded-xs bg-accent-amber/15 border border-accent-amber/50 font-bold">
                UNDER DEVELOPMENT
              </span>
            )}
            {project.id === 'retrace' && project.isHackathonPrototype && (
              <span className="font-label text-label-xs text-accent-cyan uppercase px-2 py-0.5 rounded-xs bg-accent-cyan/15 border border-accent-cyan/50 font-bold">
                HACKATHON PROTOTYPE
              </span>
            )}
          </div>
          <button
            id="modal-close-btn"
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="w-8 h-8 rounded-xs bg-surface-container-high border border-outline text-on-surface flex items-center justify-center hover:border-primary hover:text-primary transition-colors duration-state-change shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-body-md">close</span>
          </button>
        </div>

        {/* Hero Summary Row */}
        <div className="flex flex-col sm:flex-row items-start gap-gutter-md">
          <div
            id="modal-thumb-wrap"
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-sm bg-surface-container-low border border-outline-variant p-gutter-xs flex items-center justify-center shrink-0"
          >
            <img
              src={project.img || project.image}
              alt={project.title}
              className="w-full h-full object-contain pixel-art select-none"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs flex-1">
            <h3 id="modal-title" className="font-headline text-headline-md text-on-surface">
              {project.title}
            </h3>
            <p id="modal-desc" className="font-body text-body-sm text-on-surface-variant">
              {project.desc}
            </p>
            {project.id === 'retrace' && project.prototypeNote && (
              <p className="font-body text-body-xs text-accent-cyan/90 bg-accent-cyan/10 border border-accent-cyan/30 px-2 py-1 rounded-xs mt-1">
                {project.prototypeNote}
              </p>
            )}
          </div>
        </div>

        {/* Stack Badges */}
        <div
          id="modal-stack-list"
          className="flex flex-wrap gap-gutter-xs p-gutter-sm rounded-sm bg-surface-container-low border border-outline-variant"
        >
          {project.stack?.map((tech) => (
            <span
              key={tech}
              className="px-gutter-sm py-px rounded-xs bg-surface-container border border-outline font-label text-label-xs text-on-surface uppercase"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Key Metrics Strip (only when present) */}
        {project.metrics?.length > 0 && (
          <div
            id="modal-metrics-grid"
            className="flex flex-wrap items-center justify-center gap-gutter-lg border-y border-outline-variant py-gutter-sm"
          >
            {project.metrics.map((m) => (
              <div key={m.label} className="flex flex-col items-center text-center gap-px">
                <span className={`font-label text-label-sm font-bold ${m.accent || 'text-primary'}`}>
                  {m.value}
                </span>
                <span className="font-label text-[10px] text-on-surface-variant uppercase">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Interactive Case Study Tabs */}
        <div
          className="flex flex-wrap items-center gap-gutter-xs border-b border-outline-variant pb-gutter-xs"
          role="tablist"
          aria-label="Case study sections"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-modal-tab={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`modal-tab-btn px-gutter-sm py-gutter-xs rounded-xs font-label text-label-sm uppercase transition-colors duration-state-change border cursor-pointer ${
                  isActive
                    ? 'border-accent-pink bg-surface-container-high text-accent-pink font-bold'
                    : 'border-outline bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Panel Content */}
        <div className="rounded-sm bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
          <p id="modal-panel-heading" className="font-label text-label-sm text-accent-cyan uppercase">
            {currentTabContent.heading}
          </p>
          <p id="modal-panel-body" className="font-body text-body-md text-on-surface text-pretty">
            {currentTabContent.body}
          </p>
          <ul
            id="modal-panel-bullets"
            className="flex flex-col gap-gutter-xs font-body text-body-md text-on-surface-variant pt-gutter-xs"
          >
            {currentTabContent.bullets?.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-gutter-xs">
                <span className="text-accent-pink shrink-0 font-bold">▸</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Modal Footer Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-outline-variant">
          <div id="modal-nav-group" className="flex items-center gap-gutter-xs">
            <button
              id="modal-prev-btn"
              type="button"
              onClick={navigatePrev}
              disabled={currentIndex <= 0}
              className="px-gutter-sm py-gutter-xs rounded-xs bg-surface-container-low border border-outline font-label text-label-sm text-on-surface-variant hover:border-primary hover:text-on-surface uppercase transition-colors duration-state-change disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              ← PREV
            </button>
            <button
              id="modal-next-btn"
              type="button"
              onClick={navigateNext}
              disabled={currentIndex < 0 || currentIndex >= PROJECT_ORDER.length - 1}
              className="px-gutter-sm py-gutter-xs rounded-xs bg-surface-container-low border border-outline font-label text-label-sm text-on-surface-variant hover:border-primary hover:text-on-surface uppercase transition-colors duration-state-change disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              NEXT →
            </button>
          </div>
          <div className="flex items-center gap-gutter-sm flex-wrap">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-gutter-md py-gutter-xs rounded-xs bg-accent-green/20 text-accent-green border border-accent-green/50 font-label text-label-sm font-bold uppercase hover:bg-accent-green/30 transition-colors duration-state-change"
              >
                LIVE DEMO ↗
              </a>
            )}
            <a
              id="modal-repo-link"
              href={project.repoUrl || 'https://github.com/nishthagupta09'}
              target="_blank"
              rel="noopener noreferrer"
              className="px-gutter-md py-gutter-xs rounded-xs bg-on-surface text-on-primary font-label text-label-sm font-bold uppercase hover:bg-primary transition-colors duration-state-change"
            >
              CODE ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
