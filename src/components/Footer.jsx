import { personalInfo, academy } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-panel border-t border-bone/10 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs text-dim">
        
        {/* Left: Identity & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <span className="text-bone font-semibold tracking-wider">
            {personalInfo.callsign}
          </span>
          <span className="hidden sm:inline text-bone/20">|</span>
          <span>&copy; {currentYear} ALL RIGHTS RESERVED</span>
        </div>

        {/* Center: TAP Academy Credit Convention */}
        <div className="text-center">
          <span className="text-dim">Trained at </span>
          <a
            href={academy.url}
            target="_blank"
            rel="noreferrer"
            className="text-signal hover:text-bone underline underline-offset-4 font-medium transition-colors"
          >
            {academy.name}
          </a>
        </div>

        {/* Right: Technical Readout & Return to top */}
        <div className="flex items-center gap-4 text-center sm:text-right">
          <span className="text-bone/40">[SYS_STATUS: OPTIMAL]</span>
          <a
            href="#home"
            className="text-bone hover:text-signal transition-colors uppercase tracking-wider"
          >
            [TOP &uarr;]
          </a>
        </div>

      </div>
    </footer>
  );
}
