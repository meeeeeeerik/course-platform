import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Course, Category, Level } from '../../types';
import { COURSES } from '../../utils/mockData';

interface CoursesState {
  courses: Course[];
  filtered: Course[];
  selectedCourse: Course | null;
  searchQuery: string;
  selectedCategory: Category | 'All';
  selectedLevel: Level | 'All';
  sortBy: 'popular' | 'rating' | 'newest' | 'price_low' | 'price_high';
  isLoading: boolean;
  wishlist: string[];
}

const initialState: CoursesState = {
  courses: COURSES,
  filtered: COURSES,
  selectedCourse: null,
  searchQuery: '',
  selectedCategory: 'All',
  selectedLevel: 'All',
  sortBy: 'popular',
  isLoading: false,
  wishlist: JSON.parse(localStorage.getItem('cp_wishlist') || '[]'),
};

const applyFilters = (state: CoursesState): Course[] => {
  let result = [...state.courses];
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    result = result.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q)) ||
        c.instructor.name.toLowerCase().includes(q),
    );
  }
  if (state.selectedCategory !== 'All')
    result = result.filter((c) => c.category === state.selectedCategory);
  if (state.selectedLevel !== 'All') result = result.filter((c) => c.level === state.selectedLevel);
  switch (state.sortBy) {
    case 'popular':
      result.sort((a, b) => b.studentCount - a.studentCount);
      break;
    case 'rating':
      result.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      result.sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated));
      break;
    case 'price_low':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price_high':
      result.sort((a, b) => b.price - a.price);
      break;
  }
  return result;
};

export const fetchCourse = createAsyncThunk('courses/fetchOne', async (id: string) => {
  await new Promise((r) => setTimeout(r, 300));
  return COURSES.find((c) => c.id === id) ?? null;
});

const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.filtered = applyFilters(state);
    },
    setCategory: (state, action: PayloadAction<Category | 'All'>) => {
      state.selectedCategory = action.payload;
      state.filtered = applyFilters(state);
    },
    setLevel: (state, action: PayloadAction<Level | 'All'>) => {
      state.selectedLevel = action.payload;
      state.filtered = applyFilters(state);
    },
    setSortBy: (state, action: PayloadAction<CoursesState['sortBy']>) => {
      state.sortBy = action.payload;
      state.filtered = applyFilters(state);
    },
    clearFilters: (state) => {
      state.searchQuery = '';
      state.selectedCategory = 'All';
      state.selectedLevel = 'All';
      state.sortBy = 'popular';
      state.filtered = state.courses;
    },
    toggleWishlist: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      const idx = state.wishlist.indexOf(id);
      if (idx >= 0) state.wishlist.splice(idx, 1);
      else state.wishlist.push(id);
      localStorage.setItem('cp_wishlist', JSON.stringify(state.wishlist));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourse.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchCourse.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedCourse = action.payload;
      })
      .addCase(fetchCourse.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { setSearch, setCategory, setLevel, setSortBy, clearFilters, toggleWishlist } =
  coursesSlice.actions;
export const coursesReducer = coursesSlice.reducer;
