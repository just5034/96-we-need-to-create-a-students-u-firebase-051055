'use client';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { mockRequirements } from '@/lib/data';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, Circle } from 'lucide-react';
import { Badge } from '../ui/badge';

export function AuditTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Degree Requirements</CardTitle>
        <CardDescription>An overview of your progress towards fulfilling graduation requirements.</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple" defaultValue={mockRequirements.map(cat => cat.id)} className="w-full">
          {mockRequirements.map(category => (
            <AccordionItem value={category.id} key={category.id}>
              <AccordionTrigger className="font-headline text-lg hover:no-underline">
                {category.name}
              </AccordionTrigger>
              <AccordionContent>
                <div className="flex flex-col gap-4 pl-2">
                  {category.requirements.map(req => {
                    const progress = req.creditsRequired > 0 ? (req.creditsCompleted / req.creditsRequired) * 100 : 100;
                    return (
                      <div key={req.id} className="p-4 border rounded-lg bg-background/50">
                        <div className="flex justify-between items-center mb-2">
                          <div className="flex items-center gap-2">
                            {req.isSatisfied ? (
                              <CheckCircle2 className="w-5 h-5 text-green-500" />
                            ) : (
                              <Circle className="w-5 h-5 text-muted-foreground" />
                            )}
                            <h4 className="font-semibold text-foreground">{req.name}</h4>
                          </div>
                          <span className="text-sm text-muted-foreground font-medium">
                            {req.creditsCompleted} / {req.creditsRequired} credits
                          </span>
                        </div>
                        <Progress value={progress} className="h-2" />
                        {req.courses.length > 0 && (
                          <div className="mt-3">
                            <h5 className="text-sm font-semibold mb-1">Completed Courses:</h5>
                            <div className="flex flex-wrap gap-2">
                                {req.courses.map(course => (
                                    <Badge key={course.id} variant="secondary">{course.code}</Badge>
                                ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
