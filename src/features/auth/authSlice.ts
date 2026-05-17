import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { User } from '../../types';

interface AuthState {
  user: User | null;
  error: string | null;
}

const loadUser = (): User | null => {
  try {
    return JSON.parse(localStorage.getItem('cp_user') || 'null');
  } catch {
    return null;
  }
};

const initialState: AuthState = { user: loadUser(), error: null };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ email: string; password: string }>) => {
      const { email, password } = action.payload;
      // Load registered users
      const users: (User & { password: string })[] = JSON.parse(
        localStorage.getItem('cp_users') || '[]',
      );
      const found = users.find((u) => u.email === email && u.password === password);
      if (!found) {
        state.error = 'Invalid email or password';
        return;
      }
      const { password: _p, ...user } = found;
      state.user = user;
      state.error = null;
      localStorage.setItem('cp_user', JSON.stringify(user));
    },
    register: (state, action: PayloadAction<{ name: string; email: string; password: string }>) => {
      const { name, email, password } = action.payload;
      const users: (User & { password: string })[] = JSON.parse(
        localStorage.getItem('cp_users') || '[]',
      );
      if (users.find((u) => u.email === email)) {
        state.error = 'Email already registered';
        return;
      }
      const newUser: User & { password: string } = {
        id: Date.now().toString(),
        name,
        email,
        password,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      };
      users.push(newUser);
      localStorage.setItem('cp_users', JSON.stringify(users));
      const { password: _p, ...user } = newUser;
      state.user = user;
      state.error = null;
      localStorage.setItem('cp_user', JSON.stringify(user));
    },
    logout: (state) => {
      state.user = null;
      localStorage.removeItem('cp_user');
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { login, register, logout, clearError } = authSlice.actions;
export const authReducer = authSlice.reducer;
