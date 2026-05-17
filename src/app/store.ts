import { configureStore } from '@reduxjs/toolkit';
import { coursesReducer } from '../features/courses/coursesSlice';
import { enrollmentReducer } from '../features/enrollment/enrollmentSlice';
import { authReducer } from '../features/auth/authSlice';
import { uiReducer } from '../features/ui/uiSlice';

export const store = configureStore({
  reducer: {
    courses: coursesReducer,
    enrollment: enrollmentReducer,
    auth: authReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
