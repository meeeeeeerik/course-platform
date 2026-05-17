import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  LinearProgress,
  Chip,
  Avatar,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import SchoolIcon from '@mui/icons-material/School';
import { useAppSelector } from '../../app/hooks';
import { COURSES } from '../../utils/mockData';
import { fmtDuration } from '../../utils/format';

export function Dashboard() {
  const navigate = useNavigate();
  const user = useAppSelector((s) => s.auth.user);
  const enrollments = useAppSelector((s) => s.enrollment.enrollments);

  if (!user) {
    return (
      <Container sx={{ py: 8, textAlign: 'center' }}>
        <SchoolIcon sx={{ fontSize: 80, color: 'action.disabled', mb: 2 }} />
        <Typography variant="h5" color="text.secondary" mb={2}>
          Sign in to view your learning dashboard
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate('/auth')}
          sx={{ borderRadius: 8, px: 4 }}
        >
          Sign In
        </Button>
      </Container>
    );
  }

  const enrolledCourses = enrollments
    .map((e) => ({
      enrollment: e,
      course: COURSES.find((c) => c.id === e.courseId),
    }))
    .filter((x) => x.course);

  const totalHours = enrolledCourses.reduce((s, { course }) => s + (course?.duration ?? 0), 0);
  const completed = enrollments.filter((e) => e.progress === 100).length;
  const certificates = enrollments.filter((e) => e.certificate).length;

  return (
    <Box sx={{ py: { xs: 3, sm: 5 } }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
          <Avatar
            sx={{
              width: 56,
              height: 56,
              backgroundColor: 'primary.main',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {user.name[0]}
          </Avatar>
          <Box>
            <Typography variant="h4" fontWeight={800}>
              Welcome back, {user.name.split(' ')[0]}!
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Continue your learning journey
            </Typography>
          </Box>
        </Box>

        {/* Stats */}
        <Grid container spacing={2} mb={4}>
          {[
            {
              label: 'Enrolled Courses',
              value: enrollments.length,
              icon: <SchoolIcon />,
              color: '#A435F0',
            },
            {
              label: 'Hours Learned',
              value: fmtDuration(totalHours),
              icon: <PlayArrowIcon />,
              color: '#1EA7A1',
            },
            { label: 'Completed', value: completed, icon: <EmojiEventsIcon />, color: '#F69C08' },
            {
              label: 'Certificates',
              value: certificates,
              icon: <EmojiEventsIcon />,
              color: '#2EA44F',
            },
          ].map((s) => (
            <Grid item xs={6} md={3} key={s.label}>
              <Card>
                <CardContent sx={{ p: 2.5, textAlign: 'center' }}>
                  <Box sx={{ color: s.color, mb: 1 }}>{s.icon}</Box>
                  <Typography variant="h4" fontWeight={900} sx={{ color: s.color }}>
                    {s.value}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {s.label}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* My Courses */}
        <Typography variant="h5" fontWeight={800} mb={2}>
          My Courses
        </Typography>
        {enrolledCourses.length === 0 ? (
          <Box sx={{ py: 8, textAlign: 'center' }}>
            <SchoolIcon sx={{ fontSize: 64, color: 'action.disabled', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" mb={2}>
              You haven't enrolled in any courses yet
            </Typography>
            <Button
              variant="contained"
              onClick={() => navigate('/')}
              sx={{ borderRadius: 8, px: 4 }}
            >
              Browse Courses
            </Button>
          </Box>
        ) : (
          <Grid container spacing={2}>
            {enrolledCourses.map(
              ({ enrollment, course }) =>
                course && (
                  <Grid item xs={12} sm={6} md={4} key={course.id}>
                    <Card sx={{ height: '100%' }}>
                      <Box sx={{ position: 'relative', paddingTop: '50%', overflow: 'hidden' }}>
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
                        {enrollment.certificate && (
                          <Chip
                            icon={<EmojiEventsIcon />}
                            label="Certified"
                            color="success"
                            sx={{ position: 'absolute', top: 8, right: 8, fontWeight: 700 }}
                          />
                        )}
                      </Box>
                      <CardContent sx={{ p: 2 }}>
                        <Typography
                          variant="body1"
                          fontWeight={700}
                          sx={{ mb: 0.5, lineHeight: 1.3 }}
                        >
                          {course.title}
                        </Typography>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          mb={1.5}
                          display="block"
                        >
                          {course.instructor.name}
                        </Typography>
                        <Box sx={{ mb: 0.5, display: 'flex', justifyContent: 'space-between' }}>
                          <Typography variant="caption" color="text.secondary">
                            Progress
                          </Typography>
                          <Typography variant="caption" fontWeight={700} color="primary">
                            {enrollment.progress}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={enrollment.progress}
                          sx={{
                            mb: 2,
                            height: 6,
                            borderRadius: 4,
                            backgroundColor: 'rgba(164,53,240,0.15)',
                            '& .MuiLinearProgress-bar': { backgroundColor: 'primary.main' },
                          }}
                        />
                        <Button
                          fullWidth
                          variant={enrollment.progress === 100 ? 'outlined' : 'contained'}
                          size="small"
                          onClick={() => navigate(`/learn/${course.id}`)}
                          sx={{ borderRadius: 6 }}
                        >
                          {enrollment.progress === 100
                            ? 'Review Course'
                            : enrollment.progress === 0
                              ? 'Start Learning'
                              : 'Continue'}
                        </Button>
                      </CardContent>
                    </Card>
                  </Grid>
                ),
            )}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

