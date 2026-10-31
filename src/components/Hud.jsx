import { useState } from 'react';
import { personalInfo, navLinks } from '../data/portfolioData';

export default function Hud() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-ink/85 backdrop-blur-md border-b border-bone/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Call sign / identity */}
        <a
          href="#home"
          className="flex items-center gap-3 group text-bone hover:text-signal transition-colors"
        >
          <span className="w-2.5 h-2.5 bg-signal rounded-none shadow-[0_0_8px_#ff5b1f] animate-pulse" />
          <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest uppercase">
            {personalInfo.callsign}
          </span>
        </a>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 font-mono text-xs tracking-widest uppercase">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="text-dim hover:text-bone hover:border-b hover:border-signal pb-1 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Telemetry / Status */}
        <div className="hidden lg:flex items-center gap-4 font-mono text-[11px] text-dim tracking-wider uppercase">
          <span className="text-bone/40">[LOC: {personalInfo.location}]</span>
          <span className="px-2 py-0.5 bg-panel border border-bone/10 text-signal text-[10px]">
            SYS_NORMAL
          </span>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden font-mono text-xs text-bone border border-bone/20 px-3 py-1.5 uppercase tracking-wider hover:border-signal"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? 'CLOSE' : 'MENU'}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-panel border-b border-bone/10 px-6 py-4 flex flex-col gap-4 font-mono text-xs uppercase tracking-widest">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-dim hover:text-signal py-1 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-bone/10 text-[10px] text-dim flex justify-between">
            <span>{personalInfo.status}</span>
            <span className="text-signal">{personalInfo.coordinates}</span>
          </div>
        </div>
      )}
    </header>
  );
}
