export type Category =
  | 'Development'
  | 'Design'
  | 'Business'
  | 'Marketing'
  | 'Data Science'
  | 'DevOps'
  | 'Mobile'
  | 'Security';
export type Level = 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
export type Language = 'English' | 'Spanish' | 'Russian' | 'German';

export interface Lesson {
  id: string;
  title: string;
  duration: number; // seconds
  type: 'video' | 'quiz' | 'article';
  isPreview: boolean;
  videoUrl?: string;
}

export interface Section {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Instructor {
  id: string;
  name: string;
  avatar: string;
  title: string;
  bio: string;
  rating: number;
  students: number;
  courses: number;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  previewVideo?: string;
  instructor: Instructor;
  category: Category;
  level: Level;
  language: Language;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  studentCount: number;
  duration: number; // total minutes
  lessonCount: number;
  sections: Section[];
  reviews: Review[];
  tags: string[];
  requirements: string[];
  outcomes: string[];
  lastUpdated: string;
  isBestseller?: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
}

export interface Enrollment {
  courseId: string;
  enrolledAt: string;
  progress: number; // 0-100
  completedLessons: string[];
  lastLessonId?: string;
  certificate?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}
