import {
  Box,
  Container,
  Typography,
  IconButton,
  Divider,
  Grid,
  Link as MuiLink,
} from '@mui/material';

import GitHubIcon from '@mui/icons-material/GitHub';
import TelegramIcon from '@mui/icons-material/Telegram';
import InstagramIcon from '@mui/icons-material/Instagram';
import SchoolIcon from '@mui/icons-material/School';

import { Link } from 'react-router-dom';
import { useAppSelector } from '../../app/hooks';

export function Footer() {
  const dark = useAppSelector((s) => s.ui.darkMode);

  return (
    <Box
      component="footer"
      sx={{
        mt: 8,
        borderTop: dark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
        backgroundColor: 'background.paper',
        pt: 5,
        pb: 3,
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={4} mb={4}>
          {/* Brand column */}
          <Grid item xs={12} sm={6} md={4}>
            <Box
              component={Link}
              to="/"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                mb: 1.5,
                textDecoration: 'none',
                color: 'inherit',
                width: 'fit-content',
              }}
            >
              <SchoolIcon sx={{ color: 'primary.main' }} />
              <Typography variant="h6" fontWeight={900}>
                Learnify
              </Typography>
            </Box>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 2, lineHeight: 1.7, maxWidth: 280 }}
            >
              The world's best platform for online learning. Join millions of students advancing
              their careers with top-rated courses.
            </Typography>

            <Box sx={{ display: 'flex', gap: 1 }}>
              {[
                { icon: <GitHubIcon />, href: 'https://github.com/meeeeeeerik', label: 'GitHub' },
                { icon: <TelegramIcon />, href: 'https://t.me/meeeeeeerik', label: 'Telegram' },
                {
                  icon: <InstagramIcon />,
                  href: 'https://www.instagram.com/meeeeeeerik/',
                  label: 'Instagram',
                },
              ].map((s) => (
                <IconButton
                  key={s.label}
                  component="a"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                  sx={{
                    color: 'text.secondary',
                    border: dark
                      ? '1px solid rgba(255,255,255,0.1)'
                      : '1px solid rgba(0,0,0,0.1)',
                    '&:hover': { color: 'primary.main', borderColor: 'primary.main' },
                    transition: 'all 0.2s',
                  }}
                >
                  {s.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Categories column */}
          <Grid item xs={6} sm={3} md={2}>
            <Typography variant="subtitle2" fontWeight={800} mb={1.5}>
              Categories
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.8 }}>
              {[
                { label: 'Development', to: '/category/development' },
                { label: 'Design', to: '/category/design' },
                { label: 'Business', to: '/category/business' },
                { label: 'Data Science', to: '/category/data-science' },
                { label: 'Marketing', to: '/category/marketing' },
              ].map((c) => (
                <MuiLink
                  key={c.label}
                  component={Link}
                  to={c.to}
                  underline="none"
                  sx={{ color: 'text.secondary', fontSize: 14, '&:hover': { color: 'primary.main' } }}
                >
                  {c.label}
                </MuiLink>
              ))}
            </Box>
          </Grid>

          {/* Company column */}
          <Grid item xs={6} sm={3} md={2}>
            <Typography variant="subtitle2" fontWeight={800} mb={1.5}>
              Company
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.8 }}>
              {[
                { label: 'About Us', to: '/about' },
                { label: 'Careers', to: '/careers' },
                { label: 'Blog', to: '/blog' },
                { label: 'Press', to: '/press' },
                { label: 'Affiliates', to: '/affiliates' },
              ].map((l) => (
                <MuiLink
                  key={l.label}
                  component={Link}
                  to={l.to}
                  underline="none"
                  sx={{ color: 'text.secondary', fontSize: 14, '&:hover': { color: 'primary.main' } }}
                >
                  {l.label}
                </MuiLink>
              ))}
            </Box>
          </Grid>

          {/* Support column */}
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle2" fontWeight={800} mb={1.5}>
              Support
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.8 }}>
              {[
                { label: 'Help Center', to: '/help' },
                { label: 'Contact Us', to: '/contact' },
                { label: 'Privacy Policy', to: '/privacy' },
                { label: 'Terms of Service', to: '/terms' },
                { label: 'Cookie Settings', to: '/cookies' },
              ].map((l) => (
                <MuiLink
                  key={l.label}
                  component={Link}
                  to={l.to}
                  underline="none"
                  sx={{ color: 'text.secondary', fontSize: 14, '&:hover': { color: 'primary.main' } }}
                >
                  {l.label}
                </MuiLink>
              ))}
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ opacity: 0.08, mb: 2 }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
          <Typography variant="caption" color="text.disabled">
            © {new Date().getFullYear()} Learnify. All rights reserved.
          </Typography>

          <Typography variant="caption" color="text.disabled">
            Built with React · Redux Toolkit · Material UI
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

