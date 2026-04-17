import { PapersSection } from '../components/PapersSection';
import { PageTitle } from '../components/PageTitle';
import { FileText } from 'lucide-react';

export function PapersPage() {
  return (
    <div>
      <PageTitle 
        title="Research Papers" 
        subtitle="Access cutting-edge research and academic publications"
        icon={<FileText className="w-8 h-8 text-white" />}
      />
      <PapersSection />
    </div>
  );
}