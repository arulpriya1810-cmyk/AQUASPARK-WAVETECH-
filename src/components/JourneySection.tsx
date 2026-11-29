import { JOURNEY_MILESTONES, MEDIA_ASSETS } from '../data/content';
import { ResilientImage } from './ResilientImage';

export function JourneySection() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="scroll-mt-20 py-20 sm:py-28 bg-white"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#DCE6EE] aspect-[4/3] bg-[#081C2E]">
              <ResilientImage
                src={MEDIA_ASSETS.journeyDesk.src}
                alt={MEDIA_ASSETS.journeyDesk.alt}
                fallbackLabel="Student Research Journey"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-6 pt-6 border-t border-[#DCE6EE]">
              <p className="font-display text-lg font-bold text-[#081C2E]">Harish A S</p>
              <p className="mt-1 text-sm text-[#556B7D]">
                <span>Creator of AquaSpark WaveTech</span>
                {' '}
                <span aria-hidden="true" className="mx-1.5 text-[#B6C7D4]">
                  ·
                </span>
                {' '}
                <span>Student-Led Sustainability Concept</span>
              </p>
              <blockquote className="mt-4 text-sm sm:text-base leading-relaxed text-[#2C4254]">
                “Meaningful climate ideas often start as honest student questions. AquaSpark
                WaveTech is my way of exploring how coastal energy and water care can work in
                harmony with the sea.”
              </blockquote>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#0D7C86]">Creator & Journey</p>
            <h2
              id="journey-heading"
              className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.015em] text-[#081C2E] leading-[1.18]"
            >
              A student-led innovation journey shaped by coastal curiosity.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#475C6E] max-w-[65ch]">
              Created by Harish A S, AquaSpark WaveTech grew out of independent student exploration
              into marine sustainability, clean-energy transitions, and shoreline water challenges.
              The initiative is intentionally shared at a high conceptual level to invite thoughtful
              mentorship, educational exchange, and collaborative learning.
            </p>

            <ol className="mt-10 divide-y divide-[#DCE6EE] border-y border-[#DCE6EE]">
              {JOURNEY_MILESTONES.map((milestone) => (
                <li key={milestone.number} className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6">
                  <div className="sm:col-span-4">
                    <p className="text-sm font-semibold text-[#0D7C86] tabular-nums">
                      <span>{milestone.number}</span>{' '}
                      <span className="ml-1.5 text-[#556B7D] font-medium">{milestone.stage}</span>
                    </p>
                  </div>
                  <div className="sm:col-span-8">
                    <h3 className="font-display text-lg font-semibold text-[#081C2E]">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#475C6E]">
                      {milestone.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
