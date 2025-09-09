'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PlusCircle } from 'lucide-react';
import { mockLoggedCourses } from '@/lib/data';
import type { Course } from '@/lib/types';
import { Textarea } from '../ui/textarea';

export function CoursesTab() {
  const [courses, setCourses] = useState<Course[]>(mockLoggedCourses);
  const [open, setOpen] = useState(false);

  const handleAddCourse = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newCourse: Course = {
      id: `c${courses.length + 1}`,
      code: formData.get('code') as string,
      title: formData.get('title') as string,
      credits: Number(formData.get('credits')),
      grade: formData.get('grade') as string,
      semester: formData.get('semester') as string,
      description: formData.get('description') as string,
    };
    setCourses(prev => [...prev, newCourse]);
    setOpen(false);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline">Course Log</CardTitle>
          <CardDescription>A record of all courses you have taken.</CardDescription>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Course
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <form onSubmit={handleAddCourse}>
              <DialogHeader>
                <DialogTitle className="font-headline">Add New Course</DialogTitle>
                <DialogDescription>Log a course you have completed.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="code" className="text-right">Code</Label>
                  <Input id="code" name="code" placeholder="e.g. CS 101" className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="title" className="text-right">Title</Label>
                  <Input id="title" name="title" placeholder="e.g. Intro to Programming" className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="credits" className="text-right">Credits</Label>
                  <Input id="credits" name="credits" type="number" placeholder="e.g. 3" className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="semester" className="text-right">Semester</Label>
                  <Input id="semester" name="semester" placeholder="e.g. Fall 2023" className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="grade" className="text-right">Grade</Label>
                  <Select name="grade">
                      <SelectTrigger className="col-span-3">
                          <SelectValue placeholder="Select a grade" />
                      </SelectTrigger>
                      <SelectContent>
                          <SelectItem value="A">A</SelectItem>
                          <SelectItem value="A-">A-</SelectItem>
                          <SelectItem value="B+">B+</SelectItem>
                          <SelectItem value="B">B</SelectItem>
                          <SelectItem value="B-">B-</SelectItem>
                          <SelectItem value="C+">C+</SelectItem>
                          <SelectItem value="C">C</SelectItem>
                          <SelectItem value="P">Pass</SelectItem>
                      </SelectContent>
                  </Select>
                </div>
                 <div className="grid grid-cols-4 items-start gap-4">
                  <Label htmlFor="description" className="text-right pt-2">Description</Label>
                   <Textarea id="description" name="description" placeholder="A brief course description" className="col-span-3" />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Save Course</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-bold">Code</TableHead>
                <TableHead className="font-bold">Title</TableHead>
                <TableHead className="text-center font-bold">Credits</TableHead>
                <TableHead className="text-center font-bold">Grade</TableHead>
                <TableHead className="font-bold">Semester</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courses.map(course => (
                <TableRow key={course.id}>
                  <TableCell className="font-medium">{course.code}</TableCell>
                  <TableCell>{course.title}</TableCell>
                  <TableCell className="text-center">{course.credits}</TableCell>
                  <TableCell className="text-center">{course.grade}</TableCell>
                  <TableCell>{course.semester}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
