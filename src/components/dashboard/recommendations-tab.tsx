'use client';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { generatePersonalizedCourseRecommendations } from '@/ai/flows/generate-personalized-course-recommendations';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Wand2 } from 'lucide-react';
import { mockLoggedCourses, mockRequirements } from '@/lib/data';

type RecommendationState = 'idle' | 'loading' | 'success' | 'error';

export function RecommendationsTab() {
  const [goals, setGoals] = useState('');
  const [recommendations, setRecommendations] = useState('');
  const [state, setState] = useState<RecommendationState>('idle');
  const { toast } = useToast();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setState('loading');
    setRecommendations('');

    try {
      const academicHistory = mockLoggedCourses.map(c => `${c.code}: ${c.title} (Grade: ${c.grade})`).join('\n');
      const degreeAudit = mockRequirements
        .flatMap(cat => cat.requirements)
        .map(req => `${req.name}: ${req.isSatisfied ? 'Completed' : 'Pending'}`)
        .join('\n');

      const result = await generatePersonalizedCourseRecommendations({
        studentGoals: goals,
        academicHistory,
        degreeAudit,
      });

      if (result && result.courseRecommendations) {
        setRecommendations(result.courseRecommendations);
        setState('success');
      } else {
        throw new Error('Failed to get recommendations.');
      }
    } catch (error) {
      console.error(error);
      setState('error');
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not generate recommendations. Please try again.',
      });
    }
  };

  const formatRecommendations = (text: string) => {
    return text.split('\n').map((line, index) => {
      if (line.match(/^\d+\./) || line.match(/^[A-Z\s]+:/)) {
        return <p key={index} className="font-bold mt-2">{line}</p>;
      }
      return <p key={index}>{line}</p>;
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Recommendation Engine</CardTitle>
          <CardDescription>Tell us your goals, and our AI advisor will suggest courses for you.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <Label htmlFor="goals" className="font-semibold">
                What are your academic and career goals?
              </Label>
              <Textarea
                id="goals"
                value={goals}
                onChange={e => setGoals(e.target.value)}
                placeholder="e.g., I want to specialize in AI and machine learning, and I'm considering grad school..."
                className="mt-2 min-h-[120px]"
                required
              />
            </div>
            <Button type="submit" disabled={state === 'loading'}>
              {state === 'loading' ? 'Generating...' : 'Get Recommendations'}
              {state !== 'loading' && <Wand2 className="ml-2 h-4 w-4" />}
            </Button>
          </form>
        </CardContent>
      </Card>
      <Card className="min-h-[300px]">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-accent-foreground" />
            <span>AI-Powered Suggestions</span>
          </CardTitle>
          <CardDescription>Based on your profile and goals.</CardDescription>
        </CardHeader>
        <CardContent>
          {state === 'loading' && (
            <div className="flex items-center justify-center h-40">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary"></div>
            </div>
          )}
          {state === 'success' && recommendations && (
            <div className="prose prose-sm dark:prose-invert max-w-none text-foreground">
                {formatRecommendations(recommendations)}
            </div>
          )}
          {state === 'idle' && (
            <div className="text-center text-muted-foreground py-10">
              Your personalized recommendations will appear here.
            </div>
          )}
           {state === 'error' && (
            <div className="text-center text-destructive py-10">
              Sorry, we couldn't generate recommendations at this time.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
