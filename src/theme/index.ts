import { createTheme } from '@mui/material/styles';
import type { Category } from '../types';

export const getTheme = (dark: boolean) =>
  createTheme({
    palette: {
      mode: dark ? 'dark' : 'light',
      primary: { main: '#A435F0' },
      secondary: { main: '#F69C08' },
      success: { main: '#1EA7A1' },
      background: {
        default: dark ? '#0C0C0C' : '#F7F9FA',
        paper: dark ? '#1C1C1C' : '#FFFFFF',
      },
    },
    typography: {
      fontFamily: '"Udemy Sans", "SF Pro Display", "Helvetica Neue", sans-serif',
      h1: { fontWeight: 900 },
      h2: { fontWeight: 800 },
      h3: { fontWeight: 800 },
      h4: { fontWeight: 700 },
      h5: { fontWeight: 700 },
      h6: { fontWeight: 700 },
    },
    shape: { borderRadius: 8 },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            border: dark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: { textTransform: 'none', fontWeight: 700, borderRadius: 6 },
        },
      },
      MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
    },
  });

export const CATEGORY_COLORS: Record<Category, string> = {
  Development: '#A435F0',
  Design: '#EB5C68',
  Business: '#F69C08',
  Marketing: '#2EA44F',
  'Data Science': '#1EA7A1',
  DevOps: '#3178C6',
  Mobile: '#F56500',
  Security: '#C0392B',
};
