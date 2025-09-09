import { User, Course, RequirementCategory, Semester } from './types';

export const mockUser: User = {
  id: 'user-123',
  name: 'Alex Doe',
  email: 'alex.doe@university.edu',
  avatarUrl: 'https://picsum.photos/100',
  major: 'Computer Science',
};

export const mockLoggedCourses: Course[] = [
  { id: 'c1', code: 'CS 101', title: 'Introduction to Programming', credits: 3, grade: 'A', semester: 'Fall 2022', description: 'Fundamentals of programming.' },
  { id: 'c2', code: 'MATH 203', title: 'Calculus I', credits: 4, grade: 'B+', semester: 'Fall 2022', description: 'Differential calculus.' },
  { id: 'c3', code: 'ENG 101', title: 'College Writing', credits: 3, grade: 'A-', semester: 'Fall 2022', description: 'Academic writing skills.' },
  { id: 'c4', code: 'CS 240', title: 'Data Structures & Algorithms', credits: 3, grade: 'A', semester: 'Spring 2023', description: 'Core data structures.' },
  { id: 'c5', code: 'PHYS 201', title: 'University Physics I', credits: 4, grade: 'B', semester: 'Spring 2023', description: 'Mechanics and heat.' },
  { id: 'c6', code: 'HIST 101', title: 'World History', credits: 3, grade: 'A', semester: 'Spring 2023', description: 'History of world civilizations.' },
];

export const mockGpaData = [
  { semester: 'Fall 2022', gpa: 3.8 },
  { semester: 'Spring 2023', gpa: 3.7 },
  { semester: 'Fall 2023', gpa: 3.9 },
  { semester: 'Spring 2024', gpa: 4.0 },
];

export const mockRequirements: RequirementCategory[] = [
  {
    id: 'req-cat-1',
    name: 'General Education',
    requirements: [
      { id: 'req1', name: 'Composition', creditsRequired: 3, creditsCompleted: 3, courses: [mockLoggedCourses[2]], isSatisfied: true },
      { id: 'req2', name: 'Humanities', creditsRequired: 3, creditsCompleted: 3, courses: [mockLoggedCourses[5]], isSatisfied: true },
      { id: 'req3', name: 'Natural Science', creditsRequired: 4, creditsCompleted: 4, courses: [mockLoggedCourses[4]], isSatisfied: true },
      { id: 'req4', name: 'Social Science', creditsRequired: 3, creditsCompleted: 0, courses: [], isSatisfied: false },
    ],
  },
  {
    id: 'req-cat-2',
    name: 'Major Requirements (Computer Science)',
    requirements: [
      { id: 'req5', name: 'Intro to CS', creditsRequired: 3, creditsCompleted: 3, courses: [mockLoggedCourses[0]], isSatisfied: true },
      { id: 'req6', name: 'Data Structures', creditsRequired: 3, creditsCompleted: 3, courses: [mockLoggedCourses[3]], isSatisfied: true },
      { id: 'req7', name: 'Computer Architecture', creditsRequired: 3, creditsCompleted: 0, courses: [], isSatisfied: false },
      { id: 'req8', name: 'Operating Systems', creditsRequired: 3, creditsCompleted: 0, courses: [], isSatisfied: false },
      { id: 'req9', name: 'Software Engineering', creditsRequired: 3, creditsCompleted: 0, courses: [], isSatisfied: false },
    ],
  },
   {
    id: 'req-cat-3',
    name: 'Mathematics Requirements',
    requirements: [
      { id: 'req10', name: 'Calculus I', creditsRequired: 4, creditsCompleted: 4, courses: [mockLoggedCourses[1]], isSatisfied: true },
      { id: 'req11', name: 'Calculus II', creditsRequired: 4, creditsCompleted: 0, courses: [], isSatisfied: false },
      { id: 'req12', name: 'Linear Algebra', creditsRequired: 3, creditsCompleted: 0, courses: [], isSatisfied: false },
    ],
  },
];

export const courseCatalog: Course[] = [
    { id: 'cat-1', code: 'CS 310', title: 'Computer Architecture', credits: 3, description: 'Learn the fundamentals of computer hardware and low-level programming.' },
    { id: 'cat-2', code: 'CS 350', title: 'Operating Systems', credits: 3, description: 'An introduction to the design and implementation of operating systems.' },
    { id: 'cat-3', code: 'CS 411', title: 'Software Engineering', credits: 3, description: 'Principles and practices of software development.' },
    { id: 'cat-4', code: 'MATH 204', title: 'Calculus II', credits: 4, description: 'Integral calculus.' },
    { id: 'cat-5', code: 'MATH 321', title: 'Linear Algebra', credits: 3, description: 'Vector spaces, matrices, and linear transformations.' },
    { id: 'cat-6', code: 'PSYC 101', title: 'Introduction to Psychology', credits: 3, description: 'A survey of the major areas of psychology.' },
    { id: 'cat-7', code: 'ART 100', title: 'Art Appreciation', credits: 3, description: 'An introduction to the visual arts.' },
];

export const mockSemesters: Semester[] = [
  {
    id: 'sem-1',
    name: 'Fall 2024',
    courses: [
      courseCatalog[0],
      courseCatalog[3],
      courseCatalog[5]
    ],
  },
  {
    id: 'sem-2',
    name: 'Spring 2025',
    courses: [
      courseCatalog[1],
      courseCatalog[4],
    ],
  },
  {
    id: 'sem-3',
    name: 'Fall 2025',
    courses: [
       courseCatalog[2]
    ],
  },
];
