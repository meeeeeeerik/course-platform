import { createSlice } from '@reduxjs/toolkit';
const uiSlice = createSlice({
  name: 'ui',
  initialState: { darkMode: localStorage.getItem('cp_dark') !== 'false' },
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
      localStorage.setItem('cp_dark', String(state.darkMode));
    },
  },
});
export const { toggleDarkMode } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;
