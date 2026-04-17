import { TrainersSection } from '../components/TrainersSection';
import { PageTitle } from '../components/PageTitle';
import { Users } from 'lucide-react';

export function TrainerPage() {
  return (
    <div>
      <PageTitle 
        title="Our Expert Trainers" 
        subtitle="Learn from industry veterans with real-world experience"
        icon={<Users className="w-8 h-8 text-white" />}
      />
      <TrainersSection />
    </div>
  );
}
