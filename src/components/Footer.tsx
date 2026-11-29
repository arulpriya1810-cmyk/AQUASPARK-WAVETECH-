import { NAV_LINKS } from '../data/content';

export function Footer() {
  return (
    <footer className="bg-[#061523] text-slate-300 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9FE2E8] rounded-xs"
            >
              AquaSpark WaveTech
            </a>
            <p className="mt-1.5 text-sm text-slate-400">
              Coastal sustainability & ocean-energy concept by Harish A S.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-300 hover:text-white transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9FE2E8] rounded-xs"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-400">
          <p>AquaSpark WaveTech · Public conceptual overview.</p>
          <p>Student-led coastal sustainability concept by Harish A S.</p>
        </div>
      </div>
    </footer>
  );
}
