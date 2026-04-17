import { BranchesSection } from '../components/BranchesSection';
import { PageTitle } from '../components/PageTitle';
import { GraduationCap } from 'lucide-react';

export function BranchesPage() {
  return (
    <div>
      <PageTitle 
        title="Engineering Branches" 
        subtitle="Explore specialized learning paths for every engineering discipline"
        icon={<GraduationCap className="w-8 h-8 text-white" />}
      />
      <BranchesSection />
    </div>
  );
}