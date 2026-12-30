import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { journeyFilters, journeyTimeline } from '../data/portfolioData';

export default function Journey() {
  const sectionRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('ALL');

  const visibleItems =
    activeFilter === 'ALL'
      ? journeyTimeline
      : journeyTimeline.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.from('.journey-entrance', {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
          y: 22,
          opacity: 0,
          stagger: 0.1,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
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
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-bone/10 mb-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-signal text-sm tracking-widest font-semibold">
              // 04
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-bold uppercase tracking-wide text-bone">
              EXPERIENCE, TRAINING &amp; EDUCATION
            </h2>
          </div>

          {/* Filter Tabs */}
          <div
            className="flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-widest"
            role="tablist"
            aria-label="Filter career timeline"
          >
            {journeyFilters.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3 py-1.5 border transition-colors ${
                    isSelected
                      ? 'bg-signal text-ink border-signal font-semibold'
                      : 'bg-panel text-dim border-bone/15 hover:border-signal/60 hover:text-bone'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline Sequence */}
        <div className="journey-entrance relative border-l border-bone/15 ml-3 sm:ml-6 pl-6 sm:pl-12 space-y-10">
          {visibleItems.map((item, idx) => (
            <article key={`${item.category}-${item.title}-${idx}`} className="relative group">
              {/* Timeline Marker Beacon */}
              <div className="absolute -left-[30px] sm:-left-[54px] top-6 w-3 h-3 bg-panel border-2 border-signal rounded-none shadow-[0_0_6px_#ff5b1f]" />

              {/* Card Container */}
              <div className="hud-frame bg-panel p-6 sm:p-8 border border-bone/10 hover:border-bone/30 transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                    <span className="px-2 py-0.5 bg-signal/10 border border-signal/50 text-signal uppercase tracking-widest text-[10px]">
                      {item.category}
                    </span>
                    <span className="text-signal font-semibold tracking-widest uppercase">
                      {item.period}
                    </span>
                    {item.duration && (
                      <span className="text-dim">· {item.duration}</span>
                    )}
                  </div>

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

                <p className="text-dim text-sm sm:text-base leading-relaxed mb-5 font-sans">
                  {item.description}
                </p>

                {item.highlights?.length > 0 && (
                  <ul className="space-y-2 mb-6 text-sm text-bone/85">
                    {item.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 bg-signal mt-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
