import { useEffect, useState } from 'react';
import { AppSimulatorSection } from './components/AppSimulatorSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InvestmentVisionSection } from './components/InvestmentVisionSection';
import { MarketingSection } from './components/MarketingSection';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ProblemMarketSection } from './components/ProblemMarketSection';
import { RoadmapSection } from './components/RoadmapSection';
import { ModalMode, TrialModal } from './components/TrialModal';
import { Language, NAV_ITEMS } from './data/hisabsathiData';

export default function App() {
  const [lang, setLang] = useState<Language>('bn');
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      <Navbar
        lang={lang}
        onToggleLang={setLang}
        activeSection={activeSection}
        onStartFree={() => setModalMode({ type: 'trial', planId: 'pro', billing: 'monthly' })}
      />

      <main className="w-full pt-20 flex-1">
        <HeroSection
          lang={lang}
          onOpenTrial={() => setModalMode({ type: 'trial', planId: 'pro', billing: 'monthly' })}
        />

        <ProblemMarketSection lang={lang} />

        <AppSimulatorSection
          lang={lang}
          onBookItp={(consultantName) => setModalMode({ type: 'itp', consultantName })}
        />

        <ArchitectureSection lang={lang} />

        <PricingSection
          lang={lang}
          onSelectPlan={(planId, billing) => setModalMode({ type: 'trial', planId, billing })}
          onFindItp={() => setModalMode({ type: 'itp' })}
        />

        <MarketingSection lang={lang} />

        <RoadmapSection lang={lang} />

        <InvestmentVisionSection
          lang={lang}
          onJumpSimulator={() => scrollTo('simulator')}
          onJumpPricing={() => scrollTo('pricing')}
        />
      </main>

      <Footer lang={lang} />

      <TrialModal lang={lang} mode={modalMode} onClose={() => setModalMode(null)} />
    </div>
  );
}
