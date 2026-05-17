import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Enrollment } from '../../types';

interface EnrollmentState {
  enrollments: Enrollment[];
  activeCourseId: string | null;
  activeLessonId: string | null;
}

const load = (): Enrollment[] => {
  try {
    return JSON.parse(localStorage.getItem('cp_enrollments') || '[]');
  } catch {
    return [];
  }
};

const save = (e: Enrollment[]) => localStorage.setItem('cp_enrollments', JSON.stringify(e));

const initialState: EnrollmentState = {
  enrollments: load(),
  activeCourseId: null,
  activeLessonId: null,
};

const enrollmentSlice = createSlice({
  name: 'enrollment',
  initialState,
  reducers: {
    enroll: (state, action: PayloadAction<string>) => {
      if (!state.enrollments.find((e) => e.courseId === action.payload)) {
        state.enrollments.push({
          courseId: action.payload,
          enrolledAt: new Date().toISOString(),
          progress: 0,
          completedLessons: [],
        });
        save(state.enrollments);
      }
    },
    completeLesson: (
      state,
      action: PayloadAction<{ courseId: string; lessonId: string; totalLessons: number }>,
    ) => {
      const { courseId, lessonId, totalLessons } = action.payload;
      const e = state.enrollments.find((e) => e.courseId === courseId);
      if (e && !e.completedLessons.includes(lessonId)) {
        e.completedLessons.push(lessonId);
        e.lastLessonId = lessonId;
        e.progress = Math.round((e.completedLessons.length / totalLessons) * 100);
        if (e.progress === 100) e.certificate = true;
        save(state.enrollments);
      }
    },
    setActiveLesson: (state, action: PayloadAction<{ courseId: string; lessonId: string }>) => {
      state.activeCourseId = action.payload.courseId;
      state.activeLessonId = action.payload.lessonId;
    },
    unenroll: (state, action: PayloadAction<string>) => {
      state.enrollments = state.enrollments.filter((e) => e.courseId !== action.payload);
      save(state.enrollments);
    },
  },
});

export const { enroll, completeLesson, setActiveLesson, unenroll } = enrollmentSlice.actions;
export const enrollmentReducer = enrollmentSlice.reducer;
