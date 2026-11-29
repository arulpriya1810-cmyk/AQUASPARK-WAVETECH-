export interface VisionPerspective {
  id: 'wave-potential' | 'desalination-stewardship' | 'coastal-resilience';
  label: string;
  heading: string;
  summary: string;
  keyFocus: string[];
}

export interface ImpactPillar {
  id: 'clean-energy' | 'water-circularity' | 'environmental-responsibility';
  number: string;
  title: string;
  lead: string;
  description: string;
  principles: string[];
}

export interface JourneyMilestone {
  number: string;
  stage: string;
  title: string;
  description: string;
}

export type InquiryRole =
  | 'school-educator'
  | 'mentor-advisor'
  | 'collaborator'
  | 'supporter';

export interface InquiryAudienceOption {
  value: InquiryRole;
  label: string;
  promptHint: string;
}

export const MEDIA_ASSETS = {
  heroWaves: {
    src: '/src/assets/images/hero_coastal_waves_1795940090150.jpg',
    alt: 'Deep navy and teal ocean swells rolling toward a calm misty coastline at dawn',
  },
  visionHorizon: {
    src: '/src/assets/images/vision_ocean_horizon_1795940093449.jpg',
    alt: 'Calm coastal teal ocean water meeting a minimalist pale granite shoreline seawall at sunrise',
  },
  impactWater: {
    src: '/src/assets/images/impact_marine_water_1795940092730.jpg',
    alt: 'Aerial view of clear teal ocean currents flowing gently across pale coastal sandbars',
  },
  journeyDesk: {
    src: '/src/assets/images/journey_coastal_notebook_1795940093264.jpg',
    alt: 'Sunlit study desk with an open blank linen notebook and sea glass overlooking a calm blue ocean horizon',
  },
} as const;

export const NAV_LINKS = [
  { href: '#vision', label: 'Vision' },
  { href: '#impact', label: 'Impact' },
  { href: '#journey', label: 'Journey' },
  { href: '#contact', label: 'Contact' },
] as const;

export const VISION_PERSPECTIVES: VisionPerspective[] = [
  {
    id: 'wave-potential',
    label: 'Wave Potential',
    heading: 'Learning from the steady rhythm of nearshore swells',
    summary:
      'Coastlines experience continuous natural wave motion day and night. AquaSpark WaveTech explores how conceptual marine clean-energy thinking can align with local coastal rhythms to support cleaner regional futures.',
    keyFocus: [
      'Exploring renewable marine motion alongside existing coastal clean-energy conversations.',
      'Focusing on thoughtful, community-scaled sustainability rather than heavy industrial footprints.',
      'Keeping environmental sensitivity central to every conceptual question.',
    ],
  },
  {
    id: 'desalination-stewardship',
    label: 'Desalination Side-Streams',
    heading: 'Rethinking coastal desalination by-products sustainably',
    summary:
      'As freshwater demand rises in coastal regions, desalination plays a growing role—yet its concentrated side-streams remain a serious ecological challenge. Our concept examines circular, ocean-mindful ways to view these side-streams with greater responsibility.',
    keyFocus: [
      'Highlighting the environmental importance of responsible coastal discharge management.',
      'Encouraging circular-resource awareness around water and coastal operations.',
      'Inviting academic and environmental dialogue on lower-impact shoreline stewardship.',
    ],
  },
  {
    id: 'coastal-resilience',
    label: 'Coastal Resilience',
    heading: 'Connecting climate curiosity with shoreline communities',
    summary:
      'Long-term ocean sustainability depends on pairing clean-energy awareness with practical care for marine habitats and the people who live beside them. AquaSpark WaveTech frames energy and water care as one shared coastal conversation.',
    keyFocus: [
      'Bridging student-led environmental curiosity with real-world coastal sustainability themes.',
      'Designing outreach that welcomes schools, educators, and sustainability mentors.',
      'Maintaining transparent, public-safe communication while early research evolves.',
    ],
  },
];

export const IMPACT_PILLARS: ImpactPillar[] = [
  {
    id: 'clean-energy',
    number: '01.',
    title: 'Clean Energy Potential',
    lead: 'Consistent coastal motion as a catalyst for renewable thinking.',
    description:
      'Ocean waves represent one of nature’s most dependable kinetic resources. At a conceptual level, AquaSpark WaveTech investigates how nearshore renewable thinking can complement broader clean-energy transitions along coastal corridors.',
    principles: [
      'Prioritize renewable coastal energy concepts that complement solar and wind variability.',
      'Keep conceptual explorations oriented toward modest footprints and long-term durability.',
      'Share public-safe educational perspectives that inspire youth interest in ocean clean-tech.',
    ],
  },
  {
    id: 'water-circularity',
    number: '02.',
    title: 'Water & Resource Circularity',
    lead: 'Shifting coastal side-streams from an afterthought to a stewardship priority.',
    description:
      'Freshwater security and marine health are deeply linked. By examining desalination side-streams through a circular sustainability lens, the concept encourages smarter conversations around minimizing coastal waste.',
    principles: [
      'Treat coastal water use and ocean discharge as connected parts of a single ecological cycle.',
      'Explore conceptual pathways that encourage reuse awareness and gentler marine return practices.',
      'Engage water-sustainability educators and mentors to refine early conceptual framing.',
    ],
  },
  {
    id: 'environmental-responsibility',
    number: '03.',
    title: 'Environmental Responsibility',
    lead: 'Marine ecosystems come before ambition.',
    description:
      'True coastal innovation must protect the shorelines and marine biodiversity it depends upon. Every stage of AquaSpark WaveTech’s journey is guided by ecological caution, open learning, and respect for coastal communities.',
    principles: [
      'Place marine habitat preservation at the center of every early-stage question.',
      'Seek constructive feedback from environmental advisors and science educators.',
      'Communicate honestly about what is conceptual today and what requires future study.',
    ],
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    number: '01.',
    stage: 'Observation',
    title: 'Curiosity at the shoreline',
    description:
      'The concept began with a straightforward student question: how can coastal communities tap into the energy of the sea while caring more responsibly for the waters around desalination hubs?',
  },
  {
    number: '02.',
    stage: 'Exploration',
    title: 'Shaping a student-led vision',
    description:
      'Harish A S began organizing interdisciplinary reading across ocean renewable energy, coastal water stewardship, and climate resilience—translating curiosity into the AquaSpark WaveTech concept.',
  },
  {
    number: '03.',
    stage: 'Dialogue',
    title: 'Learning with mentors and educators',
    description:
      'Today, AquaSpark WaveTech serves as an open conceptual platform to connect with schools, science mentors, sustainability researchers, and supporters who share a passion for cleaner coastlines.',
  },
];

export const INQUIRY_AUDIENCE_OPTIONS: InquiryAudienceOption[] = [
  {
    value: 'school-educator',
    label: 'School / Educator',
    promptHint: 'Student showcases, STEM clubs, or classroom sustainability discussions.',
  },
  {
    value: 'mentor-advisor',
    label: 'Mentor / Advisor',
    promptHint: 'Guidance on coastal sustainability, ocean science, or student entrepreneurship.',
  },
  {
    value: 'collaborator',
    label: 'Collaborator',
    promptHint: 'Shared environmental outreach, research conversations, or youth climate initiatives.',
  },
  {
    value: 'supporter',
    label: 'Supporter',
    promptHint: 'Encouragement, community introductions, or staying connected with the journey.',
  },
];
