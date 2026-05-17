import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  InputBase,
  Box,
  Tooltip,
  Container,
  alpha,
  styled,
  Button,
  Avatar,
  Menu,
  MenuItem,
  Badge,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
} from '@mui/material';

import SearchIcon from '@mui/icons-material/Search';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import FavoriteIcon from '@mui/icons-material/FavoriteBorder';
import SchoolIcon from '@mui/icons-material/School';
import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import LoginIcon from '@mui/icons-material/Login';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import LogoutIcon from '@mui/icons-material/Logout';

import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { toggleDarkMode } from '../../features/ui/uiSlice';
import { setSearch } from '../../features/courses/coursesSlice';
import { logout } from '../../features/auth/authSlice';

const SearchBox = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  backgroundColor:
    theme.palette.mode === 'dark'
      ? alpha(theme.palette.common.white, 0.07)
      : alpha(theme.palette.common.black, 0.04),
  border: `1.5px solid ${
    theme.palette.mode === 'dark'
      ? alpha(theme.palette.common.white, 0.18)
      : alpha(theme.palette.common.black, 0.22)
  }`,
  borderRadius: 50,
  padding: '4px 14px',
  transition: 'all 0.2s',
  '&:focus-within': {
    borderColor: theme.palette.primary.main,
    backgroundColor:
      theme.palette.mode === 'dark'
        ? alpha(theme.palette.common.white, 0.1)
        : alpha(theme.palette.primary.main, 0.04),
  },
}));

export function Navbar() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const dark = useAppSelector((s) => s.ui.darkMode);
  const user = useAppSelector((s) => s.auth.user);
  const wishlist = useAppSelector((s) => s.courses.wishlist);
  const enrollments = useAppSelector((s) => s.enrollment.enrollments);

  const [query, setQuery] = useState('');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  const handleSearch = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      dispatch(setSearch(query));
      navigate('/');
    }
    if (e.key === 'Escape') closeSearch();
  };

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery('');
    dispatch(setSearch(''));
  };

  const handleDrawerNav = (path: string) => {
    setDrawerOpen(false);
    navigate(path);
  };

  const SearchInput = (
    <SearchBox sx={{ width: { xs: '100%', md: 300 } }}>
      <SearchIcon sx={{ color: 'text.secondary', mr: 1, fontSize: 18, flexShrink: 0 }} />

      <InputBase
        inputRef={inputRef}
        placeholder="Search courses..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleSearch}
        sx={{ color: 'text.primary', flex: 1, fontSize: 14 }}
      />

      <IconButton size="small" onClick={closeSearch} sx={{ ml: 0.5 }}>
        <CloseIcon sx={{ fontSize: 14 }} />
      </IconButton>
    </SearchBox>
  );

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: dark ? 'rgba(12,12,12,0.96)' : 'rgba(255,255,255,0.97)',
          backdropFilter: 'blur(16px)',
          borderBottom: dark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
          color: 'text.primary',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ px: { xs: 0 }, gap: 1.5, minHeight: { xs: 56, sm: 64 } }}>
            {/* Logo */}
            <Box
              component={Link}
              to="/"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                textDecoration: 'none',
                flexShrink: 0,
                mr: 'auto',
              }}
            >
              <SchoolIcon sx={{ color: 'primary.main', fontSize: 28 }} />

              <Typography
                variant="h6"
                fontWeight={900}
                sx={{ color: 'text.primary', display: { xs: 'none', sm: 'block' } }}
              >
                Learnify
              </Typography>
            </Box>

            {/* ── Desktop controls ── */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5 }}>
              {searchOpen ? (
                SearchInput
              ) : (
                <Tooltip title="Search courses">
                  <IconButton onClick={() => setSearchOpen(true)} sx={{ color: 'text.secondary' }}>
                    <SearchIcon />
                  </IconButton>
                </Tooltip>
              )}

              {user && (
                <>
                  <Tooltip title="My Learning">
                    <IconButton component={Link} to="/dashboard" sx={{ color: 'text.secondary' }}>
                      <Badge badgeContent={enrollments.length} color="primary">
                        <SchoolIcon />
                      </Badge>
                    </IconButton>
                  </Tooltip>

                  <Tooltip title="Wishlist">
                    <IconButton component={Link} to="/" sx={{ color: 'text.secondary' }}>
                      <Badge badgeContent={wishlist.length} color="primary">
                        <FavoriteIcon />
                      </Badge>
                    </IconButton>
                  </Tooltip>
                </>
              )}

              <Tooltip title="Toggle theme">
                <IconButton
                  onClick={() => dispatch(toggleDarkMode())}
                  sx={{ color: 'text.secondary' }}
                >
                  {dark ? <LightModeIcon /> : <DarkModeIcon />}
                </IconButton>
              </Tooltip>

              {user ? (
                <>
                  <Avatar
                    onClick={(e) => setAnchorEl(e.currentTarget)}
                    sx={{
                      width: 34,
                      height: 34,
                      cursor: 'pointer',
                      ml: 0.5,
                      backgroundColor: 'primary.main',
                      fontSize: 14,
                      fontWeight: 700,
                    }}
                  >
                    {user.name[0]}
                  </Avatar>

                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={() => setAnchorEl(null)}
                    PaperProps={{ sx: { borderRadius: 2, minWidth: 180 } }}
                  >
                    <Box sx={{ px: 2, py: 1.5 }}>
                      <Typography variant="body2" fontWeight={700}>
                        {user.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {user.email}
                      </Typography>
                    </Box>

                    <Divider />

                    <MenuItem
                      onClick={() => {
                        navigate('/dashboard');
                        setAnchorEl(null);
                      }}
                    >
                      My Learning
                    </MenuItem>
                    <MenuItem
                      onClick={() => {
                        dispatch(logout());
                        setAnchorEl(null);
                      }}
                    >
                      Sign Out
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <Box sx={{ display: 'flex', gap: 1, ml: 0.5 }}>
                  <Button
                    component={Link}
                    to="/auth"
                    variant="outlined"
                    size="small"
                    sx={{ borderRadius: 6 }}
                  >
                    Log In
                  </Button>

                  <Button
                    component={Link}
                    to="/auth?tab=register"
                    variant="contained"
                    size="small"
                    sx={{ borderRadius: 6 }}
                  >
                    Sign Up
                  </Button>
                </Box>
              )}
            </Box>

            {/* ── Mobile controls ── */}
            <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 0.5 }}>
              <Tooltip title="Search">
                <IconButton
                  onClick={() => setSearchOpen((v) => !v)}
                  sx={{ color: searchOpen ? 'primary.main' : 'text.secondary' }}
                >
                  {searchOpen ? <CloseIcon /> : <SearchIcon />}
                </IconButton>
              </Tooltip>

              <IconButton
                onClick={() => dispatch(toggleDarkMode())}
                sx={{ color: 'text.secondary' }}
              >
                {dark ? <LightModeIcon /> : <DarkModeIcon />}
              </IconButton>

              <IconButton onClick={() => setDrawerOpen(true)} sx={{ color: 'text.secondary' }}>
                <MenuIcon />
              </IconButton>
            </Box>
          </Toolbar>

          {/* Mobile search row */}
          <Collapse in={searchOpen} sx={{ display: { md: 'none' } }}>
            <Box sx={{ pb: 1.5 }}>{SearchInput}</Box>
          </Collapse>
        </Container>
      </AppBar>

      {/* ── Mobile drawer ── */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            backgroundColor: dark ? '#1c1c1c' : '#ffffff',
            backgroundImage: 'none',
          },
        }}
      >
        {/* Drawer header */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 2,
            py: 1.5,
            borderBottom: dark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <SchoolIcon sx={{ color: 'primary.main' }} />
            <Typography variant="h6" fontWeight={900}>
              Learnify
            </Typography>
          </Box>

          <IconButton
            onClick={() => setDrawerOpen(false)}
            size="small"
            sx={{ color: 'text.secondary' }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        {/* User info */}
        {user && (
          <Box
            sx={{
              px: 2,
              py: 2,
              borderBottom: dark
                ? '1px solid rgba(255,255,255,0.08)'
                : '1px solid rgba(0,0,0,0.08)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Avatar
                sx={{ width: 40, height: 40, backgroundColor: 'primary.main', fontWeight: 700 }}
              >
                {user.name[0]}
              </Avatar>

              <Box>
                <Typography variant="body2" fontWeight={700}>
                  {user.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {user.email}
                </Typography>
              </Box>
            </Box>
          </Box>
        )}

        {/* Navigation links */}
        <List sx={{ pt: 1 }}>
          <ListItem disablePadding>
            <ListItemButton onClick={() => handleDrawerNav('/')} sx={{ borderRadius: 2, mx: 1 }}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <SchoolIcon sx={{ color: 'primary.main', fontSize: 20 }} />
              </ListItemIcon>
              <ListItemText
                primary="Browse Courses"
                primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
              />
            </ListItemButton>
          </ListItem>

          {user && (
            <>
              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => handleDrawerNav('/dashboard')}
                  sx={{ borderRadius: 2, mx: 1 }}
                >
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <Badge badgeContent={enrollments.length} color="primary">
                      <DashboardIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
                    </Badge>
                  </ListItemIcon>
                  <ListItemText
                    primary="My Learning"
                    primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                  />
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => handleDrawerNav('/')}
                  sx={{ borderRadius: 2, mx: 1 }}
                >
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <Badge badgeContent={wishlist.length} color="primary">
                      <FavoriteIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
                    </Badge>
                  </ListItemIcon>
                  <ListItemText
                    primary="Wishlist"
                    primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                  />
                </ListItemButton>
              </ListItem>
            </>
          )}
        </List>

        <Divider sx={{ mx: 2, opacity: 0.15 }} />

        {/* Auth actions */}
        <List>
          {!user ? (
            <>
              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => handleDrawerNav('/auth')}
                  sx={{ borderRadius: 2, mx: 1 }}
                >
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <LoginIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Log In"
                    primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                  />
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding sx={{ px: 2, mt: 1 }}>
                <Button
                  fullWidth
                  variant="contained"
                  onClick={() => handleDrawerNav('/auth?tab=register')}
                  startIcon={<PersonAddIcon />}
                  sx={{ borderRadius: 8 }}
                >
                  Sign Up Free
                </Button>
              </ListItem>
            </>
          ) : (
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => {
                  dispatch(logout());
                  setDrawerOpen(false);
                }}
                sx={{ borderRadius: 2, mx: 1 }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <LogoutIcon sx={{ fontSize: 20, color: 'error.main' }} />
                </ListItemIcon>
                <ListItemText
                  primary="Sign Out"
                  primaryTypographyProps={{
                    variant: 'body2',
                    fontWeight: 600,
                    color: 'error.main',
                  }}
                />
              </ListItemButton>
            </ListItem>
          )}
        </List>
      </Drawer>
    </>
  );
}
