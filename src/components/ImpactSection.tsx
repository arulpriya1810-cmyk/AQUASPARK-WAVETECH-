import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { IMPACT_PILLARS, MEDIA_ASSETS, type ImpactPillar } from '../data/content';
import { ResilientImage } from './ResilientImage';

export function ImpactSection() {
  const [expandedPillars, setExpandedPillars] = useState<Record<string, boolean>>({});

  const togglePillar = (id: ImpactPillar['id']) => {
    setExpandedPillars((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const [firstPillar, secondPillar, thirdPillar] = IMPACT_PILLARS;

  const renderPillarCard = (pillar: ImpactPillar, extraClassName = '') => {
    const isExpanded = Boolean(expandedPillars[pillar.id]);
    const panelId = `pillar-principles-${pillar.id}`;

    return (
      <article
        key={pillar.id}
        className={`bg-white border border-[#DCE6EE] rounded-2xl p-7 sm:p-8 flex flex-col justify-between ${extraClassName}`}
      >
        <div>
          <p className="text-sm font-semibold text-[#0D7C86] tabular-nums">{pillar.number}</p>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.015em] text-[#081C2E]">
            {pillar.title}
          </h3>
          <p className="mt-2 text-base font-medium text-[#1D3549]">{pillar.lead}</p>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#475C6E]">
            {pillar.description}
          </p>
        </div>

        <div className="mt-6 pt-5 border-t border-[#EDF3F7]">
          <button
            type="button"
            onClick={() => togglePillar(pillar.id)}
            aria-expanded={isExpanded}
            aria-controls={panelId}
            aria-label={`${isExpanded ? 'Hide' : 'View'} guiding principles for ${pillar.title}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D7C86] hover:text-[#081C2E] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D7C86] rounded-xs"
          >
            <span>
              {isExpanded ? 'Hide guiding principles' : 'View guiding principles'}
            </span>
            {isExpanded ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {isExpanded && (
            <ul id={panelId} className="mt-4 space-y-2.5">
              {pillar.principles.map((principle) => (
                <li
                  key={principle}
                  className="text-sm leading-relaxed text-[#2C4254] flex items-start gap-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0D7C86] shrink-0"
                  />
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </article>
    );
  };

  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="scroll-mt-20 py-20 sm:py-28 bg-[#F6F9FB] border-y border-[#DCE6EE]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#0D7C86]">Impact Pillars</p>
          <h2
            id="impact-heading"
            className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.015em] text-[#081C2E] leading-[1.18]"
          >
            Three sustainability themes guiding our conceptual direction.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475C6E]">
            AquaSpark WaveTech is framed around public-safe, ocean-conscious priorities that connect
            clean-energy curiosity with marine stewardship.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {renderPillarCard(firstPillar, 'lg:col-span-7')}

          <div className="lg:col-span-5 relative overflow-hidden rounded-2xl border border-[#DCE6EE] min-h-[280px] bg-[#081C2E]">
            <ResilientImage
              src={MEDIA_ASSETS.impactWater.src}
              alt={MEDIA_ASSETS.impactWater.alt}
              fallbackLabel="Marine Circularity"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#061523]/85 via-[#061523]/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-white">
              <p className="text-xs font-medium text-[#9FE2E8]">Ecological Lens</p>
              <p className="mt-1.5 font-display text-lg font-semibold leading-snug">
                Balanced coastal innovation starts with respect for natural water circulation.
              </p>
            </div>
          </div>

          {renderPillarCard(secondPillar, 'lg:col-span-6')}
          {renderPillarCard(thirdPillar, 'lg:col-span-6')}
        </div>
      </div>
    </section>
  );
}
