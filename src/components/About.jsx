import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalInfo, skillCategories, academy } from '../data/portfolioData';

// Dynamically resolve uploaded profile photo
const profileImages = import.meta.glob('/src/assets/profile/profile-picture.*', {
  eager: true,
  import: 'default',
});
const profilePicUrl = Object.values(profileImages)[0] || null;

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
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
              OPERATOR_PROFILE & SKILLS
            </h2>
          </div>
          <span className="font-mono text-xs text-dim hidden sm:inline-block tracking-widest">
            SYS_FILE: ARCHIVE_ABOUT
          </span>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Profile Portrait & Operator Dossier */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="about-anim hud-frame p-2 bg-panel border border-bone/10">
              <div className="relative aspect-[4/5] overflow-hidden bg-ink/60">
                {profilePicUrl ? (
                  <img
                    src={profilePicUrl}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-700"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <span className="font-mono text-signal text-xs uppercase tracking-widest">
                      [OPERATOR_PORTRAIT]
                    </span>
                    <span className="font-mono text-[11px] text-dim mt-2">
                      src/assets/profile/profile-picture.*
                    </span>
                  </div>
                )}
                {/* Tech scan overlay bars */}
                <div className="absolute top-2 right-2 bg-ink/90 border border-bone/20 px-2 py-0.5 font-mono text-[10px] text-signal uppercase tracking-wider">
                  ACTIVE_OP
                </div>
              </div>
              <div className="p-3 bg-panel border-t border-bone/10 font-mono text-xs text-dim flex justify-between">
                <span>NAME: {personalInfo.name}</span>
                <span className="text-signal">{personalInfo.location}</span>
              </div>
            </div>

            {/* Training accreditation badge */}
            <div className="about-anim bg-panel p-4 border border-bone/10 text-xs font-mono">
              <div className="text-signal tracking-widest uppercase mb-1">
                ACADEMIC_CREDENTIALS:
              </div>
              <p className="text-dim leading-relaxed">
                Trained at{' '}
                <a
                  href={academy.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-bone hover:text-signal underline underline-offset-4"
                >
                  {academy.name}
                </a>{' '}
                with specialized focus on full-stack web architecture, artificial intelligence workflows, and augmented reality fundamentals.
              </p>
            </div>
          </div>

          {/* Right: Bio & Technical Matrix */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="about-anim bg-panel p-6 sm:p-8 border border-bone/10">
              <div className="font-mono text-xs text-signal uppercase tracking-widest mb-3">
                // MISSION_BRIEF
              </div>
              <p className="text-bone/90 text-base sm:text-lg leading-relaxed mb-6 font-sans">
                {personalInfo.bio}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-bone/10 font-mono text-xs text-dim">
                <div>
                  <span className="text-bone/40 block">PRIMARY_ROLE:</span>
                  <span className="text-bone">{personalInfo.role}</span>
                </div>
                <div>
                  <span className="text-bone/40 block">DEPLOYMENT_STATUS:</span>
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
                    className="bg-panel/70 p-4 border border-bone/10 hud-frame hover:border-bone/30 transition-colors"
                  >
                    <div className="font-mono text-xs text-signal uppercase tracking-wider mb-3">
                      {group.category}
                    </div>
                    <ul className="space-y-1.5 font-mono text-xs text-dim">
                      {group.skills.map((skill, sIdx) => (
                        <li key={sIdx} className="flex items-center gap-2">
                          <span className="w-1 h-1 bg-signal" />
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
