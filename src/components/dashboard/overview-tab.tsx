'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { mockGpaData, mockLoggedCourses, mockRequirements } from '@/lib/data';
import { BarChart, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';
import { ChartContainer, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { GraduationCap, Star, BookCopy } from 'lucide-react';
import { useMemo } from 'react';

const chartConfig = {
  gpa: {
    label: "GPA",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export function OverviewTab() {
  const totalCreditsRequired = useMemo(() => mockRequirements.flatMap(cat => cat.requirements).reduce((sum, req) => sum + req.creditsRequired, 0), []);
  const totalCreditsCompleted = useMemo(() => mockRequirements.flatMap(cat => cat.requirements).reduce((sum, req) => sum + req.creditsCompleted, 0), []);
  const overallGpa = useMemo(() => {
    const totalPoints = mockLoggedCourses.reduce((acc, course) => {
      let gradePoint = 0;
      switch (course.grade) {
        case 'A': gradePoint = 4.0; break;
        case 'A-': gradePoint = 3.7; break;
        case 'B+': gradePoint = 3.3; break;
        case 'B': gradePoint = 3.0; break;
      }
      return acc + (gradePoint * course.credits);
    }, 0);
    const totalCredits = mockLoggedCourses.reduce((acc, course) => acc + course.credits, 0);
    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : 'N/A';
  }, []);

  const progressPercentage = (totalCreditsCompleted / totalCreditsRequired) * 100;

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-primary" />
            <span>Progress to Graduation</span>
          </CardTitle>
           <CardDescription>
            You have completed {totalCreditsCompleted} out of {totalCreditsRequired} credits.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Progress value={progressPercentage} aria-label={`${Math.round(progressPercentage)}% of credits completed`} />
          <p className="text-center text-lg font-bold text-primary">{Math.round(progressPercentage)}%</p>
        </CardContent>
      </Card>
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Star className="w-6 h-6 text-primary" />
            <span>Overall GPA</span>
          </CardTitle>
          <CardDescription>
            Your cumulative Grade Point Average.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-5xl font-bold text-center text-foreground">{overallGpa}</p>
        </CardContent>
      </Card>
       <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <BookCopy className="w-6 h-6 text-primary" />
            <span>Courses Completed</span>
          </CardTitle>
          <CardDescription>
            Total number of courses taken.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-5xl font-bold text-center text-foreground">{mockLoggedCourses.length}</p>
        </CardContent>
      </Card>
      <Card className="md:col-span-2 lg:col-span-3">
        <CardHeader>
          <CardTitle className="font-headline">GPA Trend</CardTitle>
          <CardDescription>Your GPA evolution over the past semesters.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockGpaData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border) / 0.5)" />
                <XAxis dataKey="semester" stroke="hsl(var(--muted-foreground))" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <YAxis domain={[3.0, 4.0]} stroke="hsl(var(--muted-foreground))" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <Tooltip
                    cursor={{fill: 'hsl(var(--accent) / 0.3)'}}
                    content={<ChartTooltipContent indicator="dot" />}
                />
                <Line type="monotone" dataKey="gpa" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 5, fill: 'hsl(var(--primary))' }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
