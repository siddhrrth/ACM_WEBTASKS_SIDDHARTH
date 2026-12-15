export interface User {
  id: number;
  name: string;
  email: string;
  department: string;
  role: 'student' | 'admin';
  created_at: string;
}

export type ResourceCategory =
  | 'Lecture Notes'
  | 'Lab Manual'
  | 'Past Papers'
  | 'Project Guide'
  | 'Cheatsheet'
  | 'Video / Tutorial';

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  'Lecture Notes',
  'Lab Manual',
  'Past Papers',
  'Project Guide',
  'Cheatsheet',
  'Video / Tutorial',
];

export const SEMESTERS = ['All', 'Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6', 'Sem 7', 'Sem 8'];

export interface Resource {
  id: number;
  title: string;
  description: string;
  category: ResourceCategory;
  course_code: string;
  semester: string;
  resource_url: string;
  user_id: number;
  author_name: string;
  author_department: string;
  comment_count: number;
  created_at: string;
  updated_at: string;
}

export interface ResourceComment {
  id: number;
  resource_id: number;
  user_id: number;
  body: string;
  author_name: string;
  author_department: string;
  created_at: string;
}

export interface ResourcePayload {
  title: string;
  description: string;
  category: ResourceCategory;
  course_code: string;
  semester: string;
  resource_url: string;
}
