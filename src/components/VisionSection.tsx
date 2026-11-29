import { useState } from 'react';
import { MEDIA_ASSETS, VISION_PERSPECTIVES, type VisionPerspective } from '../data/content';
import { ResilientImage } from './ResilientImage';

export function VisionSection() {
  const [activePerspectiveId, setActivePerspectiveId] =
    useState<VisionPerspective['id']>('wave-potential');

  const activePerspective =
    VISION_PERSPECTIVES.find((item) => item.id === activePerspectiveId) ?? VISION_PERSPECTIVES[0];

  return (
    <section
      id="vision"
      aria-labelledby="vision-heading"
      className="scroll-mt-20 py-20 sm:py-28 bg-white"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#0D7C86]">About & Vision</p>
              <h2
                id="vision-heading"
                className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.015em] text-[#081C2E] leading-[1.18]"
              >
                Looking at ocean energy and coastal water stewardship as one shared horizon.
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#475C6E] max-w-[65ch]">
                Coastal regions stand at the intersection of two pressing needs: dependable clean
                energy and responsible freshwater management. AquaSpark WaveTech is an early-stage
                sustainability concept exploring how nearshore wave energy potential and circular
                approaches to desalination side-streams can reinforce healthier coastlines.
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#475C6E] max-w-[65ch]">
                Rather than treating energy generation and marine water care as separate silos, the
                concept promotes an integrated, environmentally cautious perspective designed to
                spark research conversations and youth-driven climate thinking.
              </p>
            </div>

            <div className="mt-10">
              <div
                role="tablist"
                aria-label="Conceptual vision perspectives"
                className="flex flex-wrap sm:inline-flex items-center gap-1.5 p-1.5 bg-[#F1F6F9] border border-[#DCE6EE] rounded-xl"
              >
                {VISION_PERSPECTIVES.map((perspective) => {
                  const isActive = perspective.id === activePerspective.id;
                  return (
                    <button
                      key={perspective.id}
                      id={`vision-tab-${perspective.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`vision-panel-${perspective.id}`}
                      onClick={() => setActivePerspectiveId(perspective.id)}
                      className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D7C86] ${
                        isActive
                          ? 'bg-white text-[#081C2E] shadow-xs'
                          : 'text-[#475C6E] hover:text-[#081C2E]'
                      }`}
                    >
                      {perspective.label}
                    </button>
                  );
                })}
              </div>

              <div
                id={`vision-panel-${activePerspective.id}`}
                role="tabpanel"
                aria-labelledby={`vision-tab-${activePerspective.id}`}
                className="mt-5 p-6 sm:p-7 rounded-2xl bg-[#F6F9FB] border border-[#DCE6EE]"
              >
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#081C2E] tracking-tight">
                  {activePerspective.heading}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#475C6E]">
                  {activePerspective.summary}
                </p>
                <ul className="mt-5 pt-4 border-t border-[#DCE6EE] space-y-2.5">
                  {activePerspective.keyFocus.map((point) => (
                    <li
                      key={point}
                      className="text-sm leading-relaxed text-[#2C4254] flex items-start gap-3"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0D7C86] shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <figure className="flex-1 flex flex-col">
              <div className="flex-1 min-h-[300px] lg:min-h-0 overflow-hidden rounded-2xl border border-[#DCE6EE] bg-[#081C2E]">
                <ResilientImage
                  src={MEDIA_ASSETS.visionHorizon.src}
                  alt={MEDIA_ASSETS.visionHorizon.alt}
                  fallbackLabel="Coastal Horizon"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#556B7D]">
                Conceptual outlook · Nearshore wave continuity and shoreline water responsibility.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
