import { HeroSectionPro } from '../components/HeroSectionPro';
import { CompaniesSection } from '../components/CompaniesSection';
import { StatsSection } from '../components/StatsSection';
import { FeaturesSection } from '../components/FeaturesSection';
import { NumbersSection } from '../components/NumbersSection';
import { LiveActivitySection } from '../components/LiveActivitySection';
import { CTASection } from '../components/CTASection';

interface HomePageProps {
  setActiveSection: (section: string) => void;
}

export function HomePage({ setActiveSection }: HomePageProps) {
  return (
    <div>
      <HeroSectionPro setActiveSection={setActiveSection} />
      <CompaniesSection />
      <StatsSection />
      <FeaturesSection />
      <NumbersSection />
      <LiveActivitySection />
      <CTASection />
    </div>
  );
}