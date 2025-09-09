'use client';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Trash2 } from 'lucide-react';
import { courseCatalog, mockSemesters } from '@/lib/data';
import type { Course, Semester } from '@/lib/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

export function PlannerTab() {
  const [semesters, setSemesters] = useState<Semester[]>(mockSemesters);
  const [selectedCourse, setSelectedCourse] = useState<string>('');
  const [open, setOpen] = useState(false);
  
  const addCourseToSemester = (semesterId: string) => {
    if (!selectedCourse) return;
    const courseToAdd = courseCatalog.find(c => c.id === selectedCourse);
    if (!courseToAdd) return;

    setSemesters(prev => prev.map(sem => {
      if (sem.id === semesterId) {
        // Avoid adding duplicate courses
        if (sem.courses.find(c => c.id === courseToAdd.id)) {
          return sem;
        }
        return { ...sem, courses: [...sem.courses, courseToAdd] };
      }
      return sem;
    }));
  };

  const removeCourseFromSemester = (semesterId: string, courseId: string) => {
    setSemesters(prev => prev.map(sem => {
      if (sem.id === semesterId) {
        return { ...sem, courses: sem.courses.filter(c => c.id !== courseId) };
      }
      return sem;
    }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Visual Course Planner</CardTitle>
        <CardDescription>Plan your future semesters and map out your path to graduation.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {semesters.map(semester => (
            <Card key={semester.id} className="flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline text-xl">{semester.name}</CardTitle>
                <CardDescription>
                  {semester.courses.reduce((sum, c) => sum + c.credits, 0)} Credits
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="flex flex-col gap-3">
                  {semester.courses.map(course => (
                    <div key={course.id} className="relative group p-3 border rounded-lg bg-background/50 hover:shadow-md transition-shadow">
                      <p className="font-semibold">{course.code}: {course.title}</p>
                      <p className="text-sm text-muted-foreground">{course.credits} Credits</p>
                       <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-1 right-1 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => removeCourseFromSemester(semester.id, course.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
              <Dialog open={open && selectedCourse ? true : false} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button variant="ghost" className="m-4 mt-0" onClick={() => setOpen(true)}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Course
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle className="font-headline">Add Course to {semester.name}</DialogTitle>
                    <DialogDescription>Select a course from the catalog to add to your plan.</DialogDescription>
                  </DialogHeader>
                  <div className="py-4">
                     <Label>Course</Label>
                      <Select onValueChange={setSelectedCourse}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a course" />
                        </SelectTrigger>
                        <SelectContent>
                          {courseCatalog.map(course => (
                            <SelectItem key={course.id} value={course.id}>
                              {course.code} - {course.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                  </div>
                  <DialogFooter>
                    <Button onClick={() => { addCourseToSemester(semester.id); setOpen(false); setSelectedCourse(''); }}>Add to Plan</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
