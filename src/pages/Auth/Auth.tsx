import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Tab,
  Tabs,
  Alert,
  InputAdornment,
  IconButton,
  Paper,
  Avatar,
} from '@mui/material';

import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import PersonIcon from '@mui/icons-material/Person';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import SchoolIcon from '@mui/icons-material/School';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { login, register, clearError } from '../../features/auth/authSlice';

export function Auth() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const user = useAppSelector((s) => s.auth.user);
  const error = useAppSelector((s) => s.auth.error);

  const [tab, setTab] = useState(searchParams.get('tab') === 'register' ? 1 : 0);
  const [showPwd, setShowPwd] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  useEffect(() => {
    if (user) navigate('/dashboard');
  }, [user]);

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(clearError());
    setForm((p) => ({ ...p, [field]: e.target.value }));
  };

  const handleSubmit = () => {
    if (tab === 0) {
      dispatch(login({ email: form.email, password: form.password }));
    } else {
      if (!form.name.trim()) return;
      dispatch(register({ name: form.name, email: form.email, password: form.password }));
    }
  };

  const switchTab = (next: number) => {
    setTab(next);
    dispatch(clearError());
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #1a0533 0%, #0c0c0c 100%)',
        p: 2,
      }}
    >
      {/* Back button */}
      <Box sx={{ position: 'absolute', top: 20, left: 20 }}>
        <Button
          component={Link}
          to="/"
          startIcon={<ArrowBackIcon />}
          sx={{ color: 'rgba(255,255,255,0.6)' }}
        >
          Back
        </Button>
      </Box>

      <Container maxWidth="xs">
        {/* Logo */}
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Avatar
            sx={{ bgcolor: 'primary.main', mx: 'auto', mb: 1.5, width: 52, height: 52 }}
          >
            <SchoolIcon />
          </Avatar>

          <Typography variant="h5" fontWeight={900} color="white">
            Learnify
          </Typography>

          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)' }}>
            Your learning journey starts here
          </Typography>
        </Box>

        {/* Form card */}
        <Paper
          elevation={0}
          sx={{ p: { xs: 3, sm: 4 }, borderRadius: 3, border: '1px solid rgba(164,53,240,0.3)' }}
        >
          <Tabs
            value={tab}
            onChange={(_, v) => switchTab(v)}
            variant="fullWidth"
            sx={{
              mb: 3,
              '& .Mui-selected': { color: 'primary.main' },
              '& .MuiTabs-indicator': { backgroundColor: 'primary.main' },
              '& .MuiTab-root': { textTransform: 'none', fontWeight: 700 },
            }}
          >
            <Tab label="Sign In" />
            <Tab label="Sign Up" />
          </Tabs>

          {error && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <Box
            sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit(); }}
          >
            {tab === 1 && (
              <TextField
                label="Full Name"
                value={form.name}
                onChange={handleChange('name')}
                fullWidth
                size="small"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            )}

            <TextField
              label="Email"
              type="email"
              value={form.email}
              onChange={handleChange('email')}
              fullWidth
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon fontSize="small" color="action" />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              label="Password"
              type={showPwd ? 'text' : 'password'}
              value={form.password}
              onChange={handleChange('password')}
              fullWidth
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon fontSize="small" color="action" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPwd(!showPwd)} size="small">
                      {showPwd ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              variant="contained"
              size="large"
              onClick={handleSubmit}
              fullWidth
              sx={{ borderRadius: 8, py: 1.3, fontWeight: 700 }}
            >
              {tab === 0 ? 'Sign In' : 'Create Account'}
            </Button>
          </Box>

          <Typography
            variant="caption"
            color="text.secondary"
            display="block"
            textAlign="center"
            mt={2}
          >
            {tab === 0 ? "Don't have an account? " : 'Already have an account? '}

            <Box
              component="span"
              sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 700 }}
              onClick={() => switchTab(tab === 0 ? 1 : 0)}
            >
              {tab === 0 ? 'Sign Up' : 'Sign In'}
            </Box>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

