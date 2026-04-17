import { CoursesSection } from '../components/CoursesSection';
import { PageTitle } from '../components/PageTitle';
import { BookOpen } from 'lucide-react';

export function CoursesPage() {
  return (
    <div>
      <PageTitle 
        title="Premium Courses" 
        subtitle="Industry-aligned courses with NPTEL-quality academics and hands-on projects"
        icon={<BookOpen className="w-8 h-8 text-white" />}
      />
      <CoursesSection />
    </div>
  );
}