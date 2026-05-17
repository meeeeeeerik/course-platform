import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Chip,
  Rating,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Avatar,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Card,
  CardContent,
  CircularProgress,
  LinearProgress,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckIcon from '@mui/icons-material/Check';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import ArticleIcon from '@mui/icons-material/Article';
import QuizIcon from '@mui/icons-material/Quiz';
import LockIcon from '@mui/icons-material/Lock';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PeopleIcon from '@mui/icons-material/People';
import LanguageIcon from '@mui/icons-material/Language';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchCourse } from '../../features/courses/coursesSlice';
import { enroll } from '../../features/enrollment/enrollmentSlice';
import { CATEGORY_COLORS } from '../../theme';
import { fmtDuration, fmtSeconds, fmtPrice, fmtStudents, calcDiscount } from '../../utils/format';

const lessonIcon = (type: string) => {
  if (type === 'quiz') return <QuizIcon sx={{ fontSize: 16 }} />;
  if (type === 'article') return <ArticleIcon sx={{ fontSize: 16 }} />;
  return <PlayCircleIcon sx={{ fontSize: 16 }} />;
};

export function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { selectedCourse: course, isLoading } = useAppSelector((s) => s.courses);
  const user = useAppSelector((s) => s.auth.user);
  const enrollment = useAppSelector((s) => s.enrollment.enrollments.find((e) => e.courseId === id));
  const dark = useAppSelector((s) => s.ui.darkMode);

  useEffect(() => {
    if (id) dispatch(fetchCourse(id));
    window.scrollTo(0, 0);
  }, [id]);

  const handleEnroll = () => {
    if (!user) {
      navigate('/auth');
      return;
    }
    dispatch(enroll(course!.id));
    navigate(`/learn/${course!.id}`);
  };

  if (isLoading)
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
        <CircularProgress />
      </Box>
    );
  if (!course)
    return (
      <Container sx={{ py: 8, textAlign: 'center' }}>
        <Typography color="text.secondary">Course not found</Typography>
      </Container>
    );

  const catColor = CATEGORY_COLORS[course.category];
  const discount = calcDiscount(course.originalPrice, course.price);
  const totalLessons = course.sections.reduce((s, sec) => s + sec.lessons.length, 0);

  return (
    <Box>
      {/* Hero banner */}
      <Box
        sx={{
          background: dark
            ? 'linear-gradient(135deg, #1a0533 0%, #0c0c0c 100%)'
            : 'linear-gradient(135deg, #1c1d1f 0%, #2d2f31 100%)',
          py: { xs: 4, md: 6 },
          color: 'white',
        }}
      >
        <Container maxWidth="xl">
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(-1)}
            sx={{ color: 'rgba(255,255,255,0.7)', mb: 2 }}
          >
            Back
          </Button>
          <Grid container spacing={4}>
            <Grid item xs={12} md={8}>
              <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                <Chip
                  label={course.category}
                  size="small"
                  sx={{ backgroundColor: catColor, color: 'white', fontWeight: 700 }}
                />
                <Chip
                  label={course.level}
                  size="small"
                  variant="outlined"
                  sx={{ borderColor: 'rgba(255,255,255,0.3)', color: 'white', fontWeight: 700 }}
                />
                {course.isBestseller && (
                  <Chip
                    label="Bestseller"
                    size="small"
                    sx={{ backgroundColor: '#F69C08', color: 'white', fontWeight: 700 }}
                  />
                )}
              </Box>
              <Typography
                variant="h3"
                fontWeight={900}
                sx={{
                  mb: 1.5,
                  fontSize: { xs: '1.6rem', md: '2.2rem' },
                  color: 'white',
                  lineHeight: 1.2,
                }}
              >
                {course.title}
              </Typography>
              <Typography
                variant="h6"
                sx={{ color: 'rgba(255,255,255,0.8)', mb: 2, fontWeight: 400 }}
              >
                {course.subtitle}
              </Typography>
              <Box
                sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap', mb: 2 }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Typography variant="body2" fontWeight={800} color="secondary">
                    {course.rating}
                  </Typography>
                  <Rating value={course.rating} precision={0.1} readOnly size="small" />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    ({fmtStudents(course.reviewCount)} ratings)
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <PeopleIcon sx={{ fontSize: 15, color: 'rgba(255,255,255,0.6)' }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    {fmtStudents(course.studentCount)} students
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Avatar src={course.instructor.avatar} sx={{ width: 28, height: 28 }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                  Created by <strong>{course.instructor.name}</strong>
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, mt: 2, flexWrap: 'wrap' }}>
                {[
                  {
                    icon: <AccessTimeIcon sx={{ fontSize: 15 }} />,
                    label: `${fmtDuration(course.duration)} total`,
                  },
                  {
                    icon: <PlayCircleIcon sx={{ fontSize: 15 }} />,
                    label: `${totalLessons} lessons`,
                  },
                  { icon: <LanguageIcon sx={{ fontSize: 15 }} />, label: course.language },
                  {
                    icon: <EmojiEventsIcon sx={{ fontSize: 15 }} />,
                    label: 'Certificate of completion',
                  },
                ].map((m) => (
                  <Box key={m.label} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Box sx={{ color: 'rgba(255,255,255,0.5)' }}>{m.icon}</Box>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      {m.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ py: { xs: 3, sm: 5 } }}>
        <Grid container spacing={4}>
          {/* Main content */}
          <Grid item xs={12} md={8}>
            {/* What you'll learn */}
            <Card
              sx={{
                mb: 3,
                border: '2px solid',
                borderColor: dark ? 'rgba(164,53,240,0.3)' : 'rgba(164,53,240,0.2)',
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h5" fontWeight={800} mb={2}>
                  What you'll learn
                </Typography>
                <Grid container spacing={1}>
                  {course.outcomes.map((o, i) => (
                    <Grid item xs={12} sm={6} key={i}>
                      <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                        <CheckIcon
                          sx={{ color: 'success.main', fontSize: 18, mt: 0.2, flexShrink: 0 }}
                        />
                        <Typography variant="body2">{o}</Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>

            {/* Requirements */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="h5" fontWeight={800} mb={1.5}>
                Requirements
              </Typography>
              <List dense disablePadding>
                {course.requirements.map((r, i) => (
                  <ListItem key={i} disablePadding sx={{ mb: 0.5 }}>
                    <ListItemIcon sx={{ minWidth: 28 }}>
                      <Box
                        sx={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          backgroundColor: 'text.secondary',
                          mt: 0.3,
                        }}
                      />
                    </ListItemIcon>
                    <ListItemText primary={r} primaryTypographyProps={{ variant: 'body2' }} />
                  </ListItem>
                ))}
              </List>
            </Box>

            {/* Course content */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="h5" fontWeight={800} mb={0.5}>
                Course Content
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={2}>
                {course.sections.length} sections · {totalLessons} lessons ·{' '}
                {fmtDuration(course.duration)} total length
              </Typography>
              {course.sections.map((section) => (
                <Accordion
                  key={section.id}
                  defaultExpanded={section.id === 's1'}
                  elevation={0}
                  sx={{
                    border: dark
                      ? '1px solid rgba(255,255,255,0.08)'
                      : '1px solid rgba(0,0,0,0.08)',
                    mb: 1,
                    borderRadius: '8px !important',
                    '&:before': { display: 'none' },
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ fontWeight: 700 }}>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body1" fontWeight={700}>
                        {section.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {section.lessons.length} lessons ·{' '}
                        {fmtDuration(
                          Math.round(section.lessons.reduce((s, l) => s + l.duration, 0) / 60),
                        )}
                      </Typography>
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails sx={{ pt: 0 }}>
                    {section.lessons.map((lesson) => (
                      <Box
                        key={lesson.id}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1.5,
                          py: 1,
                          borderBottom: '1px solid',
                          borderColor: 'divider',
                          '&:last-child': { borderBottom: 'none' },
                        }}
                      >
                        <Box sx={{ color: lesson.isPreview ? 'primary.main' : 'text.disabled' }}>
                          {lessonIcon(lesson.type)}
                        </Box>
                        <Typography variant="body2" sx={{ flex: 1 }}>
                          {lesson.title}
                        </Typography>
                        {lesson.isPreview ? (
                          <Chip
                            label="Preview"
                            size="small"
                            color="primary"
                            sx={{ height: 18, fontSize: 10 }}
                          />
                        ) : (
                          <LockIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
                        )}
                        <Typography variant="caption" color="text.secondary">
                          {fmtSeconds(lesson.duration)}
                        </Typography>
                      </Box>
                    ))}
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>

            {/* Instructor */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="h5" fontWeight={800} mb={2}>
                Your Instructor
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <Avatar src={course.instructor.avatar} sx={{ width: 80, height: 80 }} />
                <Box>
                  <Typography variant="h6" fontWeight={800} color="primary">
                    {course.instructor.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" mb={1}>
                    {course.instructor.title}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2, mb: 1, flexWrap: 'wrap' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Rating
                        value={course.instructor.rating}
                        readOnly
                        size="small"
                        precision={0.1}
                      />
                      <Typography variant="caption">{course.instructor.rating} rating</Typography>
                    </Box>
                    <Typography variant="caption" color="text.secondary">
                      {fmtStudents(course.instructor.students)} students
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {course.instructor.courses} courses
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {course.instructor.bio}
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Reviews */}
            <Box>
              <Typography variant="h5" fontWeight={800} mb={2}>
                Student Reviews
              </Typography>
              <Box sx={{ display: 'flex', gap: 3, mb: 3, alignItems: 'center' }}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h2" fontWeight={900} color="secondary">
                    {course.rating}
                  </Typography>
                  <Rating value={course.rating} readOnly precision={0.1} />
                  <Typography variant="caption" color="text.secondary">
                    Course Rating
                  </Typography>
                </Box>
              </Box>
              {course.reviews.map((r) => (
                <Box
                  key={r.id}
                  sx={{
                    mb: 2.5,
                    pb: 2.5,
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    '&:last-child': { borderBottom: 'none' },
                  }}
                >
                  <Box sx={{ display: 'flex', gap: 1.5, mb: 1 }}>
                    <Avatar src={r.avatar} sx={{ width: 38, height: 38 }} />
                    <Box>
                      <Typography variant="body2" fontWeight={700}>
                        {r.userName}
                      </Typography>
                      <Rating value={r.rating} readOnly size="small" />
                    </Box>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {r.comment}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* Sticky purchase card */}
          <Grid item xs={12} md={4}>
            <Card sx={{ position: { md: 'sticky' }, top: { md: 100 } }}>
              <Box sx={{ position: 'relative', paddingTop: '56%', overflow: 'hidden' }}>
                <Box
                  component="img"
                  src={course.imageUrl}
                  alt={course.title}
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'rgba(0,0,0,0.35)',
                  }}
                >
                  <PlayCircleIcon sx={{ fontSize: 56, color: 'white' }} />
                </Box>
              </Box>
              <CardContent sx={{ p: 2.5 }}>
                {enrollment ? (
                  <>
                    <Typography variant="body2" fontWeight={700} mb={1}>
                      Your progress
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={enrollment.progress}
                      sx={{
                        mb: 0.5,
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: 'rgba(164,53,240,0.15)',
                        '& .MuiLinearProgress-bar': { backgroundColor: 'primary.main' },
                      }}
                    />
                    <Typography variant="caption" color="text.secondary" mb={2} display="block">
                      {enrollment.progress}% complete · {enrollment.completedLessons.length}/
                      {totalLessons} lessons
                    </Typography>
                    {enrollment.certificate && (
                      <Chip
                        icon={<EmojiEventsIcon />}
                        label="Certificate Earned!"
                        color="success"
                        sx={{ mb: 2, width: '100%' }}
                      />
                    )}
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      onClick={() => navigate(`/learn/${course.id}`)}
                      sx={{ borderRadius: 8, mb: 1 }}
                    >
                      Continue Learning
                    </Button>
                  </>
                ) : (
                  <>
                    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, mb: 0.5 }}>
                      <Typography variant="h4" fontWeight={900}>
                        {fmtPrice(course.price)}
                      </Typography>
                      <Typography
                        variant="h6"
                        color="text.disabled"
                        sx={{ textDecoration: 'line-through' }}
                      >
                        {fmtPrice(course.originalPrice)}
                      </Typography>
                      <Chip
                        label={`${discount}% off`}
                        size="small"
                        color="error"
                        sx={{ fontWeight: 700 }}
                      />
                    </Box>
                    <Typography
                      variant="caption"
                      color="error"
                      fontWeight={700}
                      mb={2}
                      display="block"
                    >
                      🔥 2 days left at this price!
                    </Typography>
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      onClick={handleEnroll}
                      sx={{ borderRadius: 8, mb: 1, py: 1.5, fontSize: 16 }}
                    >
                      Enroll Now
                    </Button>
                    <Button
                      fullWidth
                      variant="outlined"
                      size="large"
                      sx={{ borderRadius: 8, mb: 2 }}
                    >
                      Try for Free
                    </Button>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      display="block"
                      textAlign="center"
                      mb={2}
                    >
                      30-Day Money-Back Guarantee
                    </Typography>
                  </>
                )}
                <Divider sx={{ mb: 2, opacity: 0.1 }} />
                <Typography variant="subtitle2" fontWeight={700} mb={1}>
                  This course includes:
                </Typography>
                {[
                  {
                    icon: <PlayCircleIcon sx={{ fontSize: 16 }} />,
                    text: `${fmtDuration(course.duration)} on-demand video`,
                  },
                  {
                    icon: <ArticleIcon sx={{ fontSize: 16 }} />,
                    text: `${course.lessonCount} downloadable resources`,
                  },
                  { icon: <LanguageIcon sx={{ fontSize: 16 }} />, text: 'Full lifetime access' },
                  {
                    icon: <EmojiEventsIcon sx={{ fontSize: 16 }} />,
                    text: 'Certificate of completion',
                  },
                ].map((f, i) => (
                  <Box
                    key={i}
                    sx={{
                      display: 'flex',
                      gap: 1,
                      alignItems: 'center',
                      mb: 0.8,
                      color: 'text.secondary',
                    }}
                  >
                    {f.icon}
                    <Typography variant="caption">{f.text}</Typography>
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

