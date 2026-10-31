import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { journeyTimeline } from '../data/portfolioData';

export default function Journey() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.from('.timeline-item', {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
          x: -25,
          opacity: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power3.out',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="py-24 border-b border-bone/10 relative bg-ink hud-grid"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center justify-between pb-8 border-b border-bone/10 mb-16">
          <div className="flex items-center gap-3">
            <span className="font-mono text-signal text-sm tracking-widest font-semibold">
              // 04
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-bold uppercase tracking-wide text-bone">
              TRAJECTORY & MILESTONES
            </h2>
          </div>
          <span className="font-mono text-xs text-dim hidden sm:inline-block tracking-widest">
            LOG_SEQUENCE: CAREER_PATH
          </span>
        </div>

        {/* Timeline Sequence */}
        <div className="relative border-l border-bone/15 ml-4 sm:ml-8 pl-6 sm:pl-12 space-y-12">
          {journeyTimeline.map((item, idx) => (
            <div key={idx} className="timeline-item relative group">
              {/* Timeline Marker Beacon */}
              <div className="absolute -left-[31px] sm:-left-[55px] top-1.5 w-3 h-3 bg-panel border-2 border-signal rounded-none shadow-[0_0_6px_#ff5b1f]" />

              {/* Card Container */}
              <div className="hud-frame bg-panel p-6 sm:p-8 border border-bone/10 hover:border-bone/30 transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs text-signal font-semibold tracking-widest uppercase">
                    {item.period}
                  </span>
                  {item.organizationUrl ? (
                    <a
                      href={item.organizationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs text-bone hover:text-signal transition-colors underline underline-offset-4"
                    >
                      {item.organization} &rarr;
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-dim">
                      {item.organization}
                    </span>
                  )}
                </div>

                <h3 className="font-sans text-xl sm:text-2xl font-bold text-bone mb-3">
                  {item.title}
                </h3>

                <p className="text-dim text-sm sm:text-base leading-relaxed mb-6 font-sans">
                  {item.description}
                </p>

                {/* Milestone Tags */}
                <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                  {item.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 bg-ink border border-bone/10 text-bone/80 tracking-wide"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
