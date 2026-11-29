import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ImpactSection } from './components/ImpactSection';
import { JourneySection } from './components/JourneySection';
import { VisionSection } from './components/VisionSection';
import type { InquiryRole } from './data/content';

export default function App() {
  const [selectedRole, setSelectedRole] = useState<InquiryRole>('school-educator');

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#081C2E]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#081C2E] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header onNavigateToContact={() => scrollToSection('contact')} />

      <main id="main-content" className="flex-1">
        <HeroSection
          onExploreVision={() => scrollToSection('vision')}
          onNavigateToContact={() => scrollToSection('contact')}
        />
        <VisionSection />
        <ImpactSection />
        <JourneySection />
        <ContactSection selectedRole={selectedRole} onSelectRole={setSelectedRole} />
      </main>

      <Footer />
    </div>
  );
}
