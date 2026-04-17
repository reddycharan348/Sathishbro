import { AIFeaturesSection } from '../components/AIFeaturesSection';
import { AIToolsListSection } from '../components/AIToolsListSection';
import { PageTitle } from '../components/PageTitle';
import { Brain } from 'lucide-react';

export function AIToolsPage() {
  return (
    <div>
      <PageTitle 
        title="AI-Powered Tools" 
        subtitle="Your intelligent learning assistant for personalized education"
        icon={<Brain className="w-8 h-8 text-white" />}
      />
      <AIFeaturesSection />
      <AIToolsListSection />
    </div>
  );
}