import { CareerHubSection } from '../components/CareerHubSection';
import { JobRolesSection } from '../components/JobRolesSection';
import { PageTitle } from '../components/PageTitle';
import { Briefcase } from 'lucide-react';

export function CareerPage() {
  return (
    <div>
      <PageTitle 
        title="Career Hub" 
        subtitle="Complete placement preparation and career guidance"
        icon={<Briefcase className="w-8 h-8 text-white" />}
      />
      <CareerHubSection />
      <JobRolesSection />
    </div>
  );
}