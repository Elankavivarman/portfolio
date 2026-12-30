import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  personalInfo,
  dossierDetails,
  languagesSpoken,
  softSkills,
  skillCategories,
  academy,
} from '../data/portfolioData';

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.from('.about-anim', {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
          y: 24,
          opacity: 0,
          stagger: 0.08,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 border-b border-bone/10 relative bg-ink"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="about-anim flex items-center justify-between pb-8 border-b border-bone/10 mb-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-signal text-sm tracking-widest font-semibold">
              // 02
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-bold uppercase tracking-wide text-bone">
              PROFILE &amp; TECHNICAL STACK
            </h2>
          </div>
          <span className="font-mono text-xs text-dim hidden sm:inline-block tracking-widest">
            SYS_FILE: ARCHIVE_ABOUT
          </span>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Structured Operator Dossier */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="about-anim hud-frame p-6 bg-panel border border-bone/10">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-bone/10 font-mono text-xs">
                <span className="text-signal uppercase tracking-widest">
                  // OPERATOR_DOSSIER
                </span>
                <span className="text-dim text-[10px]">ID: {personalInfo.callsign}</span>
              </div>

              <dl className="space-y-3 font-mono text-xs">
                {dossierDetails.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-2.5 border-b border-bone/5 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-dim uppercase tracking-wider text-[10px] shrink-0">
                      {item.label}
                    </dt>
                    <dd className="text-bone sm:text-right">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Languages & Soft Skills */}
            <div className="about-anim grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="bg-panel p-5 border border-bone/10">
                <div className="font-mono text-[11px] text-signal uppercase tracking-widest mb-3">
                  // LANGUAGES
                </div>
                <div className="flex flex-wrap gap-2 font-mono text-xs">
                  {languagesSpoken.map((lang, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-ink border border-bone/10 text-bone"
                    >
                      {lang.name}{' '}
                      <span className="text-dim">· {lang.level}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-panel p-5 border border-bone/10">
                <div className="font-mono text-[11px] text-signal uppercase tracking-widest mb-3">
                  // SOFT_SKILLS
                </div>
                <div className="flex flex-wrap gap-2 font-mono text-xs">
                  {softSkills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-ink border border-bone/10 text-bone/90"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Training accreditation badge */}
            <div className="about-anim bg-panel p-5 border border-bone/10 text-xs font-mono">
              <div className="text-signal tracking-widest uppercase mb-1.5">
                // CURRENT_TRAINING
              </div>
              <p className="text-dim leading-relaxed">
                Pursuing 6-month Full Stack Development placement training at{' '}
                <a
                  href={academy.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-bone hover:text-signal underline underline-offset-4"
                >
                  {academy.name}
                </a>{' '}
                (Java, SQL, HTML, CSS &amp; JavaScript — Sep 2026 to Mar 2027).
              </p>
            </div>
          </div>

          {/* Right: Summary & Technical Matrix */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="about-anim bg-panel p-6 sm:p-8 border border-bone/10">
              <div className="font-mono text-xs text-signal uppercase tracking-widest mb-3">
                // PROFESSIONAL_SUMMARY
              </div>
              <p className="text-bone/90 text-base sm:text-lg leading-relaxed mb-6 font-sans">
                {personalInfo.bio}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-bone/10 font-mono text-xs text-dim">
                <div>
                  <span className="text-bone/40 block">TARGET_ROLE:</span>
                  <span className="text-bone">Entry-Level {personalInfo.role}</span>
                </div>
                <div>
                  <span className="text-bone/40 block">AVAILABILITY:</span>
                  <span className="text-signal">{personalInfo.status}</span>
                </div>
              </div>
            </div>

            {/* Technical Skills Matrix */}
            <div className="about-anim flex flex-col gap-4">
              <div className="font-mono text-xs text-dim uppercase tracking-widest">
                // TECHNICAL_CAPABILITIES_MATRIX
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skillCategories.map((group, idx) => (
                  <div
                    key={idx}
                    className="bg-panel/80 p-5 border border-bone/10 hud-frame hover:border-bone/30 transition-colors"
                  >
                    <div className="font-mono text-xs text-signal uppercase tracking-wider mb-3">
                      {group.category}
                    </div>
                    <ul className="space-y-1.5 font-mono text-xs text-dim">
                      {group.skills.map((skill, sIdx) => (
                        <li key={sIdx} className="flex items-center gap-2">
                          <span className="w-1 h-1 bg-signal shrink-0" />
                          <span className="text-bone/90">{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
