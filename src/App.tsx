import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PixelWalkerLine } from './components/PixelWalkerLine';
import { GamesSection } from './components/GamesSection';
import { InDevelopmentSection } from './components/InDevelopmentSection';
import { StudioCreditsSection } from './components/StudioCreditsSection';
import { PrinciplesSection } from './components/PrinciplesSection';
import { PressSection } from './components/PressSection';
import { QuoteSection } from './components/QuoteSection';
import { WorkWithUsSection } from './components/WorkWithUsSection';
import { Footer } from './components/Footer';
import { StudioModals, type ActiveModal } from './components/StudioModals';

export default function App() {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  return (
    <div className="min-h-screen bg-[var(--ink)] text-[var(--paper)]">
      <Navbar onOpenPressKit={() => setActiveModal('press-kit')} />

      <main>
        <Hero />
        <PixelWalkerLine mode="walking" />
        <GamesSection />
        <InDevelopmentSection />
        <StudioCreditsSection />
        <PrinciplesSection />
        <PressSection />
        <QuoteSection />
        <WorkWithUsSection
          onOpenRoles={() => setActiveModal('roles')}
          onOpenQuestion={() => setActiveModal('question')}
        />
      </main>

      <Footer onOpenPressKit={() => setActiveModal('press-kit')} />

      <StudioModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        onSwitchModal={(modal) => setActiveModal(modal)}
      />
    </div>
  );
}
