import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { personalInfo, metrics } from '../data/portfolioData';

// Load profile image safely regardless of folder casing (profile/ vs Profile/)
const profileImages = import.meta.glob(
  [
    '/src/assets/profile/profile-picture.{png,jpg,jpeg,webp}',
    '/src/assets/Profile/profile-picture.{png,jpg,jpeg,webp}',
  ],
  { eager: true, import: 'default' }
);
const profilePicUrl = Object.values(profileImages)[0] || null;

export default function Hero() {
  const containerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Entrance animation wrapped in gsap.context for safe cleanup
    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.from('.hero-anim', {
          y: 24,
          opacity: 0,
          stagger: 0.08,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen pt-24 pb-16 flex items-center justify-center hud-grid overflow-hidden border-b border-bone/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Col: Text & Identification */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="hero-anim flex flex-wrap items-center gap-3">
            <span className="inline-block px-2.5 py-1 bg-signal/10 border border-signal text-signal font-mono text-xs uppercase tracking-widest">
              {personalInfo.status}
            </span>
            <span className="font-mono text-xs text-dim uppercase tracking-wider">
              {personalInfo.location} · {personalInfo.coordinates}
            </span>
          </div>

          <div className="hero-anim flex flex-col gap-2">
            <p className="font-mono text-xs sm:text-sm text-signal uppercase tracking-widest">
              // {personalInfo.name} — {personalInfo.role}
            </p>
            <h1 className="font-sans text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-bone leading-[1.06]">
              {personalInfo.headline}
            </h1>
          </div>

          <p className="hero-anim text-dim text-base sm:text-lg max-w-2xl leading-relaxed">
            {personalInfo.subheadline}
          </p>

          {/* Call to Actions */}
          <div className="hero-anim flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="px-6 py-3 bg-signal text-ink font-mono text-xs uppercase tracking-widest font-semibold hover:bg-bone transition-colors"
            >
              VIEW_PROJECTS &rarr;
            </a>
            <a
              href="#contact"
              className="px-6 py-3 bg-panel border border-bone/20 text-bone font-mono text-xs uppercase tracking-widest hover:border-signal transition-colors"
            >
              CONTACT_ME
            </a>
            <div className="flex items-center gap-3 font-mono text-xs text-dim pl-1">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-signal transition-colors uppercase tracking-wider"
              >
                [GITHUB]
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-signal transition-colors uppercase tracking-wider"
              >
                [LINKEDIN]
              </a>
            </div>
          </div>

          {/* Telemetry Metrics (sourced from resume) */}
          <div className="hero-anim grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-bone/10">
            {metrics.map((m, idx) => (
              <div key={idx} className="bg-panel/70 p-3 border border-bone/10">
                <span className="block font-mono text-[10px] text-dim tracking-widest uppercase">
                  {m.label}
                </span>
                <span className="block font-mono text-xs sm:text-sm font-semibold text-bone mt-1">
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: Full-Color Profile Image with Technical HUD Frame */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          <div className="hero-anim relative w-full max-w-[360px] p-2 bg-panel/90 hud-frame border border-bone/20 shadow-2xl">
            {/* Top Coordinate Header */}
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-bone/10 font-mono text-[10px] text-dim">
              <span className="text-signal font-semibold">SYS_VISUAL // OP_01</span>
              <span>PORTRAIT</span>
            </div>

            {/* Profile Image Viewport (Full Color, No Distortion) */}
            <div className="relative aspect-[4/5] overflow-hidden bg-ink">
              {profilePicUrl ? (
                <img
                  src={profilePicUrl}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full bg-panel flex flex-col items-center justify-center text-center p-4">
                  <span className="font-mono text-signal text-xs tracking-widest uppercase">
                    OPERATOR_IMAGE
                  </span>
                  <span className="font-mono text-[10px] text-dim mt-1">
                    [STANDBY_SIGNAL]
                  </span>
                </div>
              )}
            </div>

            {/* Bottom Status Callout */}
            <div className="pt-2 mt-2 border-t border-bone/10 flex items-center justify-between font-mono text-[10px] text-dim">
              <span className="truncate pr-2">OP: {personalInfo.name}</span>
              <span className="text-signal uppercase shrink-0">[ACTIVE]</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
