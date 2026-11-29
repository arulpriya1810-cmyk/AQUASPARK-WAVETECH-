import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExploreVision: () => void;
  onNavigateToContact: () => void;
}

export function HeroSection({ onExploreVision, onNavigateToContact }: HeroSectionProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#081C2E] text-white"
    >
      <div className="absolute inset-0">
        <ResilientImage
          src={MEDIA_ASSETS.heroWaves.src}
          alt={MEDIA_ASSETS.heroWaves.alt}
          loading="eager"
          fallbackLabel="Coastal Ocean Swells"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#061523]/92 via-[#081C2E]/78 to-[#081C2E]/42"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#061523]/80 via-transparent to-[#061523]/25"
        />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32 lg:pt-32 lg:pb-36">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-[#9FE2E8] mb-5">
            <span>Coastal Sustainability</span>
            {' '}
            <span aria-hidden="true" className="mx-1.5 text-white/45">
              ·
            </span>
            {' '}
            <span>Ocean Energy Concept</span>
            {' '}
            <span aria-hidden="true" className="mx-1.5 text-white/45">
              ·
            </span>
            {' '}
            <span>By Harish A S</span>
          </p>

          <h1
            id="hero-heading"
            className="font-display font-bold tracking-[-0.02em] text-white leading-[1.1] text-[clamp(2.25rem,4.4vw,3.75rem)]"
          >
            Reimagining coastal wave energy and marine circularity.
          </h1>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-200 max-w-[60ch]">
            AquaSpark WaveTech is a student-led coastal clean-tech startup concept exploring how
            ocean wave motion and thoughtful desalination side-stream stewardship can support
            cleaner, more resilient shorelines.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <button
              type="button"
              onClick={onExploreVision}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0D7C86] hover:bg-[#0A6770] active:scale-[0.99] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore the Vision</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onNavigateToContact}
              className="inline-flex items-center gap-2 py-2.5 text-sm sm:text-base font-medium text-white hover:text-[#9FE2E8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9FE2E8] rounded-xs"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 max-w-4xl">
          <div>
            <p className="text-xs font-medium text-[#9FE2E8] tracking-wide">Core Focus</p>
            <p className="mt-1.5 text-sm sm:text-base font-medium text-white">
              Coastal wave-energy exploration
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#9FE2E8] tracking-wide">Water Stewardship</p>
            <p className="mt-1.5 text-sm sm:text-base font-medium text-white">
              Sustainable desalination side-stream thinking
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#9FE2E8] tracking-wide">Initiative Stage</p>
            <p className="mt-1.5 text-sm sm:text-base font-medium text-white">
              Student-led concept & open mentorship dialogue
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
