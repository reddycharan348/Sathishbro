import { ProjectsSection } from '../components/ProjectsSection';
import { ProjectIdeasSection } from '../components/ProjectIdeasSection';
import { PageTitle } from '../components/PageTitle';
import { Code } from 'lucide-react';

export function ProjectsPage() {
  return (
    <div>
      <PageTitle 
        title="Industry Projects" 
        subtitle="Build real-world projects and create an impressive portfolio"
        icon={<Code className="w-8 h-8 text-white" />}
      />
      <ProjectIdeasSection />
      <ProjectsSection />
    </div>
  );
}