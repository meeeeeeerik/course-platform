import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Chip,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Rating,
  Avatar,
} from '@mui/material';

import { useAppDispatch, useAppSelector } from '../../app/hooks';
import {
  setCategory,
  setLevel,
  setSortBy,
  clearFilters,
} from '../../features/courses/coursesSlice';
import { CourseCard } from '../../components/CourseCard/CourseCard';
import { CATEGORY_COLORS } from '../../theme';
import { fmtStudents } from '../../utils/format';
import type { Category, Level } from '../../types';

const CATEGORIES: (Category | 'All')[] = [
  'All',
  'Development',
  'Design',
  'Business',
  'Data Science',
  'DevOps',
  'Mobile',
  'Marketing',
  'Security',
];
const LEVELS: (Level | 'All')[] = ['All', 'Beginner', 'Intermediate', 'Advanced', 'All Levels'];
const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' },
];

const STATS = [
  { value: '75K+', label: 'Courses' },
  { value: '290M+', label: 'Students' },
  { value: '74K+', label: 'Instructors' },
  { value: '65+', label: 'Languages' },
];

export function Home() {
  const dispatch = useAppDispatch();
  const { filtered, selectedCategory, selectedLevel, sortBy, searchQuery } = useAppSelector(
    (s) => s.courses,
  );
  const dark = useAppSelector((s) => s.ui.darkMode);
  const featured = useAppSelector((s) => s.courses.courses.filter((c) => c.isFeatured));
  const allCourses = useAppSelector((s) => s.courses.courses);

  const hasFilters = selectedCategory !== 'All' || selectedLevel !== 'All' || searchQuery;

  return (
    <Box>
      {/* Hero */}
      {!hasFilters && (
        <Box
          sx={{
            background: dark
              ? 'linear-gradient(135deg, #1a0533 0%, #0c0c0c 60%)'
              : 'linear-gradient(135deg, #f3e8ff 0%, #f7f9fa 60%)',
            py: { xs: 6, md: 10 },
            borderBottom: dark
              ? '1px solid rgba(164,53,240,0.2)'
              : '1px solid rgba(164,53,240,0.1)',
          }}
        >
          <Container maxWidth="xl">
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={6}>
                <Typography variant="overline" color="primary" fontWeight={700} letterSpacing={2}>
                  #1 Online Learning Platform
                </Typography>
                <Typography
                  variant="h2"
                  fontWeight={900}
                  sx={{ mb: 2, fontSize: { xs: '2rem', md: '3rem' }, lineHeight: 1.2 }}
                >
                  Learn Without Limits
                </Typography>
                <Typography
                  variant="h6"
                  color="text.secondary"
                  sx={{ mb: 4, fontWeight: 400, lineHeight: 1.7 }}
                >
                  Start, switch, or advance your career with over 75,000 courses taught by
                  real-world experts.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Button variant="contained" size="large" sx={{ borderRadius: 8, px: 4 }}>
                    Start Learning Free
                  </Button>
                  <Button variant="outlined" size="large" sx={{ borderRadius: 8, px: 4 }}>
                    Browse Courses
                  </Button>
                </Box>
                {/* Stats */}
                <Box sx={{ display: 'flex', gap: 3, mt: 4, flexWrap: 'wrap' }}>
                  {STATS.map((s) => (
                    <Box key={s.label}>
                      <Typography variant="h5" fontWeight={900} color="primary">
                        {s.value}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {s.label}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Grid>
              {/* Featured courses preview */}
              <Grid item xs={12} md={6}>
                <Grid container spacing={2}>
                  {featured.map((c) => (
                    <Grid item xs={12} sm={6} key={c.id}>
                      <CourseCard course={c} compact />
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          </Container>
        </Box>
      )}

      <Box sx={{ py: { xs: 3, sm: 4 } }}>
        <Container maxWidth="xl">
          {/* Category pills */}
          <Box
            sx={{
              display: 'flex',
              gap: 1,
              overflowX: 'auto',
              pb: 1,
              mb: 3,
              '&::-webkit-scrollbar': { display: 'none' },
            }}
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const color = cat !== 'All' ? CATEGORY_COLORS[cat as Category] : '#A435F0';
              return (
                <Chip
                  key={cat}
                  label={cat}
                  onClick={() => dispatch(setCategory(cat as Category | 'All'))}
                  sx={{
                    flexShrink: 0,
                    fontWeight: 700,
                    fontSize: 13,
                    height: 34,
                    backgroundColor: active ? color : 'transparent',
                    color: active ? 'white' : 'text.secondary',
                    border: `1.5px solid ${active ? color : dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)'}`,
                    '&:hover': {
                      backgroundColor: `${color}22`,
                      borderColor: color,
                      color: active ? 'white' : color,
                    },
                    transition: 'all 0.2s',
                  }}
                />
              );
            })}
          </Box>

          {/* Filters row */}
          <Box sx={{ display: 'flex', gap: 2, mb: 3, alignItems: 'center', flexWrap: 'wrap' }}>
            <Typography variant="body2" color="text.secondary" sx={{ mr: 'auto' }}>
              {filtered.length} courses {searchQuery && `for "${searchQuery}"`}
            </Typography>
            <FormControl size="small" sx={{ minWidth: 130 }}>
              <InputLabel>Level</InputLabel>
              <Select
                value={selectedLevel}
                label="Level"
                onChange={(e) => dispatch(setLevel(e.target.value as Level | 'All'))}
              >
                {LEVELS.map((l) => (
                  <MenuItem key={l} value={l}>
                    {l}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: 160 }}>
              <InputLabel>Sort By</InputLabel>
              <Select
                value={sortBy}
                label="Sort By"
                onChange={(e) => dispatch(setSortBy(e.target.value as typeof sortBy))}
              >
                {SORT_OPTIONS.map((o) => (
                  <MenuItem key={o.value} value={o.value}>
                    {o.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            {hasFilters && (
              <Button
                size="small"
                onClick={() => dispatch(clearFilters())}
                color="error"
                variant="outlined"
                sx={{ borderRadius: 6 }}
              >
                Clear
              </Button>
            )}
          </Box>

          <Grid container spacing={3}>
            {/* Course grid */}
            <Grid item xs={12} lg={9}>
              {filtered.length === 0 ? (
                <Box sx={{ py: 10, textAlign: 'center' }}>
                  <Typography variant="h6" color="text.secondary" mb={2}>
                    No courses found
                  </Typography>
                  <Button variant="outlined" onClick={() => dispatch(clearFilters())}>
                    Clear filters
                  </Button>
                </Box>
              ) : (
                <Grid container spacing={2}>
                  {filtered.map((course) => (
                    <Grid item xs={12} sm={6} md={4} key={course.id}>
                      <CourseCard course={course} />
                    </Grid>
                  ))}
                </Grid>
              )}
            </Grid>

            {/* Sidebar — top instructors */}
            <Grid item xs={12} lg={3}>
              <Box
                sx={{
                  position: { lg: 'sticky' },
                  top: { lg: 100 },
                  backgroundColor: 'background.paper',
                  borderRadius: 2,
                  border: dark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
                  p: 2.5,
                }}
              >
                <Typography variant="h6" fontWeight={800} mb={2}>
                  🏆 Top Instructors
                </Typography>
                {[
                  ...new Map(
                    allCourses.map((c) => [c.instructor.id, c.instructor]),
                  ).values(),
                ].map((inst) => (
                  <Box
                    key={inst.id}
                    sx={{
                      display: 'flex',
                      gap: 1.5,
                      mb: 2,
                      pb: 2,
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                      '&:last-child': { borderBottom: 'none', mb: 0, pb: 0 },
                    }}
                  >
                    <Avatar src={inst.avatar} sx={{ width: 40, height: 40 }} />
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="body2" fontWeight={700} noWrap>
                        {inst.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" noWrap display="block">
                        {inst.title}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Rating
                          value={inst.rating}
                          precision={0.1}
                          readOnly
                          size="small"
                          sx={{ '& .MuiRating-icon': { fontSize: 11 } }}
                        />
                        <Typography variant="caption" color="text.secondary">
                          {fmtStudents(inst.students)} students
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

