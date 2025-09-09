import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AppHeader } from '@/components/header';
import { OverviewTab } from '@/components/dashboard/overview-tab';
import { AuditTab } from '@/components/dashboard/audit-tab';
import { CoursesTab } from '@/components/dashboard/courses-tab';
import { PlannerTab } from '@/components/dashboard/planner-tab';
import { RecommendationsTab } from '@/components/dashboard/recommendations-tab';
import { BookOpen, Calendar, GraduationCap, Lightbulb, LayoutDashboard } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-background">
      <AppHeader />
      <main className="p-4 sm:p-6 lg:p-8">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 h-auto">
            <TabsTrigger value="overview">
              <LayoutDashboard className="w-4 h-4 mr-2" />
              <span className="font-headline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="audit">
              <GraduationCap className="w-4 h-4 mr-2" />
              <span className="font-headline">Degree Audit</span>
            </TabsTrigger>
            <TabsTrigger value="courses">
              <BookOpen className="w-4 h-4 mr-2" />
              <span className="font-headline">Course Log</span>
            </TabsTrigger>
            <TabsTrigger value="planner">
              <Calendar className="w-4 h-4 mr-2" />
              <span className="font-headline">Planner</span>
            </TabsTrigger>
            <TabsTrigger value="recommendations">
              <Lightbulb className="w-4 h-4 mr-2" />
              <span className="font-headline">Recommendations</span>
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="mt-6">
            <OverviewTab />
          </TabsContent>
          <TabsContent value="audit" className="mt-6">
            <AuditTab />
          </TabsContent>
          <TabsContent value="courses" className="mt-6">
            <CoursesTab />
          </TabsContent>
          <TabsContent value="planner" className="mt-6">
            <PlannerTab />
          </TabsContent>
          <TabsContent value="recommendations" className="mt-6">
            <RecommendationsTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
