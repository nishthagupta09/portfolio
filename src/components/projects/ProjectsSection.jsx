import { useState, useRef, useCallback, useEffect } from 'react';
import { PROJECTS } from '../../data/siteData';
import ScrollStack, { ScrollStackItem } from './ScrollStack';
import ProjectFolderCard from './ProjectFolderCard';
import CaseStudyModal from '../modal/CaseStudyModal';

const MOBILE_MQ = '(max-width: 768px)';

export default function ProjectsSection() {
  const [activeId, setActiveId] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(MOBILE_MQ).matches : false
  );
  const scrollStackRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia(MOBILE_MQ);
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Sync active folder tab state from ScrollStack scroll progress
  const handleActiveIndexChange = useCallback((newIndex) => {
    setActiveIndex(newIndex);
  }, []);

  // Jump smoothly to a project card when its folder tab is clicked
  const handleTabClick = (index) => {
    scrollStackRef.current?.scrollToIndex(index);
  };

  const activeMobileProject = PROJECTS[mobileActiveIndex] || PROJECTS[0];

  return (
    <section id="projects" className="relative flex flex-col gap-gutter-lg pt-6 scroll-mt-20">
      {/* ── Section Header ── */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-accent-pink uppercase tracking-widest">
            SECTION 02 // EXHIBITS
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface">
            Projects
          </h2>

        </div>
        <span className="inline-flex self-start sm:self-auto items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-xs bg-surface-container border border-accent-pink/40 text-accent-pink font-label text-label-sm uppercase">
          CLICK ANY CARD → CASE STUDY
        </span>
      </header>

      {/* ── Mobile (<= 768px): Browser-style tabbed single-project view ── */}
      {isMobile ? (
        <div className="w-full" data-projects-mobile-tabs="true">
          <ProjectFolderCard
            project={activeMobileProject}
            index={mobileActiveIndex}
            total={PROJECTS.length}
            isActive={true}
            isMobileTabView={true}
            tabs={PROJECTS}
            onSelectTab={setMobileActiveIndex}
            onOpenCaseStudy={setActiveId}
          />
        </div>
      ) : (
        /* ── Desktop (> 768px): Preserved React Bits ScrollStack ── */
        <ScrollStack
          ref={scrollStackRef}
          className="w-full"
          variant="stack"
          itemDistance={620}
          itemStackDistance={0}
          stackPosition="70px"
          itemScale={0.015}
          baseScale={0.94}
          dimAmount={0.12}
          blurAmount={0}
          tiltAmount={0}
          rotationAmount={0}
          holdDistance={380}
          smoothScroll={false}
          snap={false}
          useWindowScroll={true}
          onActiveIndexChange={handleActiveIndexChange}
        >
          {PROJECTS.map((project, index) => (
            <ScrollStackItem
              key={project.id}
              itemClassName="p-0 border-0 bg-transparent"
            >
              <ProjectFolderCard
                project={project}
                index={index}
                total={PROJECTS.length}
                isActive={index === activeIndex}
                onOpenCaseStudy={setActiveId}
                onTabClick={handleTabClick}
              />
            </ScrollStackItem>
          ))}
        </ScrollStack>
      )}

      {/* ── Case Study Modal Overlay ── */}
      {activeId && (
        <CaseStudyModal
          projectId={activeId}
          onClose={() => setActiveId(null)}
          onNavigate={setActiveId}
        />
      )}
    </section>
  );
}
