import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { projects } from '../data/portfolioData';

// Dynamically load project screenshots from src/assets/projects
const projectImages = import.meta.glob('/src/assets/projects/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

// Match exact filename stem (e.g. "project-1" matches "project-1.png", not "project-10.png")
function getProjectImage(imageKey) {
  for (const path in projectImages) {
    const fileName = path.split('/').pop() || '';
    const stem = fileName.replace(/\.[^.]+$/, '');
    if (stem === imageKey) {
      return projectImages[path];
    }
  }
  return null;
}

// Signal HUD schematic placeholder shown until a real screenshot is placed in src/assets/projects/
function ProjectBlueprint({ project }) {
  const isFundForge = project.blueprint === 'fundforge';
  const topNodes = isFundForge
    ? ['SUPPORTER', 'TRUST', 'ADMIN']
    : ['TASKS', 'FILES', 'STATUS'];
  const midLabel = isFundForge
    ? '20+ REST API · JWT · MULTER'
    : 'EXPRESS.JS · REST API';
  const dbLabel = isFundForge ? 'MONGODB + PROOF STORE' : 'MONGODB DATA LAYER';

  return (
    <div className="w-full h-full bg-ink hud-grid p-5 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between font-mono text-[10px] text-dim">
        <span className="text-signal tracking-widest">ARCH_SCHEMATIC // {project.index}</span>
        <span>[NO_SCREENSHOT]</span>
      </div>

      {/* Layered system diagram */}
      <div className="flex flex-col items-center gap-2.5 my-2">
        <div className="grid grid-cols-3 gap-2 w-full max-w-sm">
          {topNodes.map((node) => (
            <div
              key={node}
              className="border border-bone/20 bg-panel/90 py-2 px-1 text-center font-mono text-[10px] tracking-wider text-bone"
            >
              <span className="block w-1.5 h-1.5 bg-signal mx-auto mb-1" />
              {node}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-6 text-signal/60 font-mono text-[10px]" aria-hidden="true">
          <span>│</span>
          <span>│</span>
          <span>│</span>
        </div>

        <div className="w-full max-w-sm border border-signal/60 bg-signal/10 py-1.5 px-3 text-center font-mono text-[10px] tracking-widest text-signal">
          {midLabel}
        </div>

        <div className="text-bone/30 font-mono text-[10px]" aria-hidden="true">
          │
        </div>

        <div className="w-full max-w-sm border border-bone/20 bg-panel py-1.5 px-3 text-center font-mono text-[10px] tracking-widest text-dim">
          {dbLabel}
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-bone/40">
        <span>ROLE: {project.role.toUpperCase()}</span>
        <span>{project.period.toUpperCase()}</span>
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.from('.project-card', {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
          y: 28,
          opacity: 0,
          stagger: 0.12,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Close project specs modal with Escape and lock background scroll while open
  useEffect(() => {
    if (!selectedProject) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 border-b border-bone/10 relative bg-ink"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between pb-8 border-b border-bone/10 mb-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-signal text-sm tracking-widest font-semibold">
              // 03
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-bold uppercase tracking-wide text-bone">
              FEATURED_PROJECTS
            </h2>
          </div>
          <span className="font-mono text-xs text-dim hidden sm:inline-block tracking-widest">
            REGISTRY: {projects.length} DEPLOYED_BUILDS
          </span>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project) => {
            const imageUrl = getProjectImage(project.image);

            return (
              <article
                key={project.id}
                className="project-card hud-frame bg-panel border border-bone/10 flex flex-col justify-between group hover:border-signal/40 transition-colors duration-300"
              >
                <div>
                  {/* Project Visual Viewport */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-ink border-b border-bone/10">
                    {imageUrl ? (
                      <>
                        <img
                          src={imageUrl}
                          alt={`${project.title} — ${project.subtitle}`}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                        <div className="absolute top-2.5 left-2.5 bg-ink/90 border border-bone/20 px-2 py-0.5 font-mono text-[10px] text-signal uppercase tracking-wider">
                          {project.index}
                        </div>
                      </>
                    ) : (
                      <ProjectBlueprint project={project} />
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2 font-mono text-[11px] text-dim uppercase tracking-wider">
                      <span>{project.subtitle}</span>
                      <span className="text-signal">{project.period}</span>
                    </div>

                    <h3 className="font-sans text-2xl font-bold text-bone mb-3 group-hover:text-signal transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-dim text-sm sm:text-base leading-relaxed mb-5 font-sans">
                      {project.description}
                    </p>

                    {/* Key Metrics Strip */}
                    {project.stats?.length > 0 && (
                      <div className="grid grid-cols-3 gap-2 mb-5">
                        {project.stats.map((stat, idx) => (
                          <div key={idx} className="bg-ink/80 border border-bone/10 p-2.5">
                            <span className="block font-mono text-[9px] text-dim tracking-widest uppercase">
                              {stat.label}
                            </span>
                            <span className="block font-mono text-xs text-bone font-semibold mt-0.5">
                              {stat.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Concise Highlights Preview */}
                    <ul className="space-y-1.5 mb-6 text-sm text-bone/85">
                      {project.highlights.slice(0, 3).map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 bg-signal mt-2 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                      {project.tech.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 bg-ink border border-bone/10 text-bone/80"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-6 sm:px-7 py-4 border-t border-bone/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-signal hover:text-bone transition-colors uppercase tracking-widest font-semibold"
                  >
                    VIEW_SPECS ({project.highlights.length}) &rarr;
                  </button>

                  <div className="flex items-center gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-dim hover:text-signal transition-colors uppercase tracking-wider"
                    >
                      CODE_REPO &rarr;
                    </a>
                    {project.liveUrl && project.liveUrl !== '#' && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-bone hover:text-signal transition-colors uppercase tracking-wider"
                      >
                        LIVE_DEMO &rarr;
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Specification Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-ink/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="hud-frame bg-panel border border-bone/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-bone/10">
              <div>
                <span className="font-mono text-xs text-signal uppercase tracking-widest">
                  {selectedProject.index} // {selectedProject.role} · {selectedProject.period}
                </span>
                <h3
                  id="project-modal-title"
                  className="font-sans text-2xl sm:text-3xl font-bold text-bone mt-1"
                >
                  {selectedProject.title}
                </h3>
                <p className="font-mono text-xs text-dim uppercase tracking-wider mt-1">
                  {selectedProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="font-mono text-xs text-bone border border-bone/20 px-3 py-1.5 hover:border-signal hover:text-signal transition-colors uppercase tracking-wider shrink-0"
                aria-label="Close project specifications"
              >
                [ESC / CLOSE]
              </button>
            </div>

            <p className="text-bone/90 text-sm sm:text-base leading-relaxed mb-6">
              {selectedProject.description}
            </p>

            <div className="mb-6">
              <div className="font-mono text-xs text-signal uppercase tracking-widest mb-3">
                // IMPLEMENTATION_HIGHLIGHTS
              </div>
              <ul className="space-y-2.5 text-sm text-bone/90">
                {selectedProject.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-mono text-[10px] text-signal mt-1 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <div className="font-mono text-xs text-dim uppercase tracking-widest mb-3">
                // TECH_STACK
              </div>
              <div className="flex flex-wrap gap-2 font-mono text-xs">
                {selectedProject.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-ink border border-bone/15 text-bone/90"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-bone/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 bg-signal text-ink font-semibold uppercase tracking-widest hover:bg-bone transition-colors"
              >
                OPEN_GITHUB &rarr;
              </a>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="text-dim hover:text-bone uppercase tracking-wider transition-colors"
              >
                BACK_TO_PROJECTS
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
