import React from 'react';
import { ActiveTab, ToolTab } from '../../types';
import { Hero } from './Hero';
import { HomeServicesSection } from './HomeServicesSection';
import { HomeCaseStudiesSection } from './HomeCaseStudiesSection';
import { HomePricingSection } from './HomePricingSection';
import { HomeToolsDockSection } from './HomeToolsDockSection';
import { HomeLeadershipJournalSection } from './HomeLeadershipJournalSection';
import { HomeImpactFaqSection } from './HomeImpactFaqSection';

interface HomePageProps {
  openContactModal: (serviceName?: string, details?: string) => void;
  onNavigatePage: (page: ActiveTab) => void;
  onNavigatePath?: (path: string) => void;
  openToolsWithTab: (tool: ToolTab) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  openContactModal,
  onNavigatePage,
  onNavigatePath,
  openToolsWithTab,
}) => {
  return (
    <div className="bg-white text-zinc-950 overflow-x-hidden">
      <Hero
        openContactModal={() => openContactModal()}
        openTools={(t) => openToolsWithTab(t)}
        onNavigatePage={onNavigatePage}
      />

      <HomeServicesSection
        openContactModal={openContactModal}
        onNavigatePage={onNavigatePage}
      />

      <HomeCaseStudiesSection openContactModal={openContactModal} />

      <HomePricingSection
        openContactModal={openContactModal}
        onNavigatePage={onNavigatePage}
      />

      <HomeToolsDockSection
        onNavigatePage={onNavigatePage}
        onNavigatePath={onNavigatePath}
        openToolsWithTab={openToolsWithTab}
        openContactModal={openContactModal}
      />

      <HomeLeadershipJournalSection
        openContactModal={openContactModal}
        onNavigatePage={onNavigatePage}
        onNavigatePath={onNavigatePath}
      />

      <HomeImpactFaqSection
        openContactModal={openContactModal}
        onNavigatePage={onNavigatePage}
      />
    </div>
  );
};
