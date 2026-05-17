import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Box, Container, Typography, Grid, Chip } from '@mui/material';

import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setCategory } from '../../features/courses/coursesSlice';
import { CourseCard } from '../../components/CourseCard/CourseCard';
import { CATEGORY_COLORS } from '../../theme';
import type { Category } from '../../types';

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  development:
    'Master the latest programming languages and frameworks. Build real-world apps and advance your engineering career.',
  design:
    'Create stunning visuals and intuitive user experiences. Learn UI/UX, graphic design, and motion graphics from industry experts.',
  business:
    'Grow your career with essential business skills. From entrepreneurship to project management — all in one place.',
  'data-science':
    'Unlock insights from data. Learn Python, machine learning, statistics, and data visualization with hands-on projects.',
  marketing:
    'Drive growth with modern marketing strategies. Master SEO, social media, email marketing, and content creation.',
};

const SLUG_TO_CATEGORY: Record<string, Category> = {
  development: 'Development',
  design: 'Design',
  business: 'Business',
  'data-science': 'Data Science',
  marketing: 'Marketing',
};

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const dispatch = useAppDispatch();
  const dark = useAppSelector((s) => s.ui.darkMode);
  const filtered = useAppSelector((s) => s.courses.filtered);

  const category = SLUG_TO_CATEGORY[slug ?? ''] ?? 'Development';
  const color = CATEGORY_COLORS[category] ?? '#A435F0';
  const description = CATEGORY_DESCRIPTIONS[slug ?? ''] ?? '';

  useEffect(() => {
    dispatch(setCategory(category));
    window.scrollTo(0, 0);
    return () => {
      dispatch(setCategory('All'));
    };
  }, [category]);

  return (
    <Box>
      <Box
        sx={{
          background: dark
            ? `linear-gradient(135deg, ${color}22 0%, #0c0c0c 60%)`
            : `linear-gradient(135deg, ${color}18 0%, #f7f9fa 60%)`,
          py: { xs: 5, md: 8 },
          borderBottom: `1px solid ${color}30`,
        }}
      >
        <Container maxWidth="xl">
          <Chip
            label="Category"
            size="small"
            sx={{ mb: 1.5, backgroundColor: `${color}20`, color }}
          />

          <Typography
            variant="h3"
            fontWeight={900}
            sx={{ mb: 1.5, fontSize: { xs: '1.8rem', md: '2.8rem' } }}
          >
            {category}
          </Typography>

          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: 600, fontWeight: 400, lineHeight: 1.7 }}
          >
            {description}
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            {filtered.length} courses available
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ py: { xs: 4, md: 6 } }}>
        {filtered.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              No courses found in this category.
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={{ xs: 2, md: 3 }}>
            {filtered.map((course) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={course.id}>
                <CourseCard course={course} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
}
