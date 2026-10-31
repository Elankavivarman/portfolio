import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '../data/portfolioData';

// Dynamically load project images from src/assets/projects
const projectImages = import.meta.glob('/src/assets/projects/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

// Helper to look up an image by project identifier
function getProjectImage(imageKey) {
  for (const path in projectImages) {
    if (path.includes(imageKey)) {
      return projectImages[path];
    }
  }
  return null;
}

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.from('.project-card', {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
          y: 30,
          opacity: 0,
          stagger: 0.12,
          duration: 0.8,
          ease: 'power3.out',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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
              FEATURED_WORKS & REPOSITORIES
            </h2>
          </div>
          <span className="font-mono text-xs text-dim hidden sm:inline-block tracking-widest">
            REGISTRY: ACTIVE_PROJECTS
          </span>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const imageUrl = getProjectImage(project.image);

            return (
              <div
                key={project.id}
                className="project-card hud-frame bg-panel border border-bone/10 flex flex-col justify-between group hover:border-bone/30 transition-all duration-300"
              >
                <div>
                  {/* Project Image Viewport */}
                  <div className="relative aspect-video overflow-hidden bg-ink/80 border-b border-bone/10">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                      />
                    ) : (
                      /* Technical Placeholder when file is absent */
                      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center hud-grid">
                        <span className="font-mono text-signal text-xs uppercase tracking-widest">
                          [IMG_ARCHIVE: {project.index}]
                        </span>
                        <span className="font-mono text-[10px] text-dim mt-1">
                          DATA_MODEL_RENDER
                        </span>
                      </div>
                    )}
                    <div className="absolute top-2 left-2 bg-ink/90 border border-bone/20 px-2 py-0.5 font-mono text-[10px] text-signal uppercase tracking-wider">
                      {project.index}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <h3 className="font-sans text-xl font-bold text-bone mb-3 group-hover:text-signal transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-dim text-sm leading-relaxed mb-6 font-sans">
                      {project.description}
                    </p>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2 mb-6 font-mono text-[11px]">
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
                <div className="p-6 pt-0 border-t border-bone/5 flex items-center justify-between font-mono text-xs">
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
                      className="text-signal hover:text-bone transition-colors uppercase tracking-wider"
                    >
                      LIVE_DEPLOY &rarr;
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
