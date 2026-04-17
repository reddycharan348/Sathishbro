import { RoadmapSection } from '../components/RoadmapSection';
import { PageTitle } from '../components/PageTitle';
import { Map } from 'lucide-react';

export function RoadmapPage() {
  return (
    <div>
      <PageTitle 
        title="Learning Roadmaps" 
        subtitle="12-week structured roadmaps designed for industry readiness"
        icon={<Map className="w-8 h-8 text-white" />}
      />
      <RoadmapSection />
    </div>
  );
}