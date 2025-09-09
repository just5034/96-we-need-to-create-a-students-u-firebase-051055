export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  major: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  credits: number;
  grade?: string;
  semester?: string;
  description: string;
}

export interface Requirement {
  id: string;
  name: string;
  creditsRequired: number;
  creditsCompleted: number;
  courses: Course[];
  isSatisfied: boolean;
}

export interface RequirementCategory {
  id: string;
  name: string;
  requirements: Requirement[];
}

export interface Semester {
  id: string;
  name: string;
  courses: Course[];
}
