import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';

import { useAppSelector } from './app/hooks';
import { store } from './app/store';
import { getTheme } from './theme';

import { Navbar } from './components/Navbar/Navbar';
import { Footer } from './components/Footer/Footer';

import { Home } from './pages/Home/Home';
import { CourseDetail } from './pages/CourseDetail/CourseDetail';
import { Learn } from './pages/Learn/Learn';
import { Dashboard } from './pages/Dashboard/Dashboard';
import { Auth } from './pages/Auth/Auth';
import { NotFound } from './pages/NotFound/NotFound';
import { CategoryPage } from './pages/Category/CategoryPage';
import { InfoPage } from './pages/Info/InfoPage';

function AppContent() {
  const dark = useAppSelector((s) => s.ui.darkMode);

  return (
    <ThemeProvider theme={getTheme(dark)}>
      <CssBaseline />

      <Box
        sx={{
          minHeight: '100vh',
          backgroundColor: 'background.default',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Routes>
          <Route path="/auth" element={<Auth />} />

          <Route path="/learn/:id" element={<Learn />} />

          <Route
            path="*"
            element={
              <>
                <Navbar />

                <Box sx={{ flexGrow: 1 }}>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/course/:id" element={<CourseDetail />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/category/:slug" element={<CategoryPage />} />

                    <Route path="/about" element={<InfoPage />} />
                    <Route path="/careers" element={<InfoPage />} />
                    <Route path="/blog" element={<InfoPage />} />
                    <Route path="/press" element={<InfoPage />} />
                    <Route path="/affiliates" element={<InfoPage />} />

                    <Route path="/help" element={<InfoPage />} />
                    <Route path="/contact" element={<InfoPage />} />
                    <Route path="/privacy" element={<InfoPage />} />
                    <Route path="/terms" element={<InfoPage />} />
                    <Route path="/cookies" element={<InfoPage />} />

                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Box>

                <Footer />
              </>
            }
          />
        </Routes>
      </Box>
    </ThemeProvider>
  );
};

export function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </Provider>
  );
}
