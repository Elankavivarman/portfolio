import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { personalInfo, metrics } from '../data/portfolioData';

// Dynamically load profile image using import.meta.glob
const profileImages = import.meta.glob('/src/assets/profile/profile-picture.*', {
  eager: true,
  import: 'default',
});
const profilePicUrl = Object.values(profileImages)[0] || null;

export default function Hero() {
  const containerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Entrance Animation with gsap.context
    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.from('.hero-anim', {
          y: 28,
          opacity: 0,
          stagger: 0.1,
          duration: 0.9,
          ease: 'power3.out',
          once: true,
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
          <div className="hero-anim flex items-center gap-3">
            <span className="inline-block px-2.5 py-1 bg-signal/10 border border-signal text-signal font-mono text-xs uppercase tracking-widest">
              {personalInfo.status}
            </span>
            <span className="font-mono text-xs text-dim uppercase tracking-wider">
              {personalInfo.coordinates}
            </span>
          </div>

          <h1 className="hero-anim font-sans text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-bone leading-[1.08]">
            {personalInfo.headline}
          </h1>

          <p className="hero-anim text-dim text-base sm:text-lg max-w-2xl leading-relaxed">
            {personalInfo.subheadline}
          </p>

          {/* Call to Actions */}
          <div className="hero-anim flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="px-6 py-3 bg-signal text-ink font-mono text-xs uppercase tracking-widest font-semibold hover:bg-bone transition-colors"
            >
              EXPLORE_PROJECTS &rarr;
            </a>
            <a
              href="#contact"
              className="px-6 py-3 bg-panel border border-bone/20 text-bone font-mono text-xs uppercase tracking-widest hover:border-signal transition-colors"
            >
              INITIATE_CONTACT
            </a>
          </div>

          {/* Telemetry Metrics */}
          <div className="hero-anim grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-bone/10">
            {metrics.map((m, idx) => (
              <div key={idx} className="bg-panel/60 p-3 border border-bone/5">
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
              <span>RGB // VIBRANT</span>
            </div>

            {/* Profile Image Viewport (Full Color, No Grayscale) */}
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
              <span>OPERATOR: {personalInfo.name}</span>
              <span className="text-signal uppercase">[ACTIVE]</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
