import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Chip,
  Button,
  LinearProgress,
  CircularProgress,
  IconButton,
  Collapse,
  Drawer,
  useMediaQuery,
  useTheme,
} from '@mui/material';

import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import QuizIcon from '@mui/icons-material/Quiz';
import ArticleIcon from '@mui/icons-material/Article';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import CloseIcon from '@mui/icons-material/Close';
import ExpandCircleDownIcon from '@mui/icons-material/ExpandCircleDown';

import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchCourse } from '../../features/courses/coursesSlice';
import { completeLesson, setActiveLesson, enroll } from '../../features/enrollment/enrollmentSlice';
import { fmtSeconds } from '../../utils/format';
import type { Lesson } from '../../types';

const THUMBNAIL = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200';

export function Learn() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const { selectedCourse: course, isLoading } = useAppSelector((s) => s.courses);
  const enrollment = useAppSelector((s) =>
    s.enrollment.enrollments.find((e) => e.courseId === id),
  );
  const dark = useAppSelector((s) => s.ui.darkMode);

  const [activeLesson, setActiveLessonLocal] = useState<Lesson | null>(null);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['s1']));
  const [curriculumOpen, setCurriculumOpen] = useState(false);
  const [titleExpanded, setTitleExpanded] = useState(false);

  useEffect(() => {
    if (id) {
      dispatch(fetchCourse(id));
      dispatch(enroll(id));
    }
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (course && !activeLesson) {
      const firstLesson = course.sections[0]?.lessons[0];
      if (firstLesson) setActiveLessonLocal(firstLesson);
    }
  }, [course]);

  if (isLoading || !course) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  const totalLessons = course.sections.reduce((s, sec) => s + sec.lessons.length, 0);
  const completedCount = enrollment?.completedLessons.length ?? 0;
  const progress = enrollment?.progress ?? 0;

  const handleLessonClick = (lesson: Lesson) => {
    setActiveLessonLocal(lesson);
    dispatch(setActiveLesson({ courseId: course.id, lessonId: lesson.id }));
    if (isMobile) setCurriculumOpen(false);
  };

  const handleComplete = () => {
    if (!activeLesson) return;

    dispatch(completeLesson({ courseId: course.id, lessonId: activeLesson.id, totalLessons }));

    const allLessons = course.sections.flatMap((s) => s.lessons);
    const idx = allLessons.findIndex((l) => l.id === activeLesson.id);
    if (idx < allLessons.length - 1) setActiveLessonLocal(allLessons[idx + 1]);
  };

  const isCompleted = (lessonId: string) =>
    enrollment?.completedLessons.includes(lessonId) ?? false;

  const toggleSection = (sectionId: string) => {
    const next = new Set(expandedSections);
    if (next.has(sectionId)) next.delete(sectionId);
    else next.add(sectionId);
    setExpandedSections(next);
  };

  // ─── Curriculum sidebar content (shared between desktop sidebar and mobile drawer) ───

  function CurriculumContent() {
    return (
    <>
      <Box sx={{ p: 2, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <Typography variant="subtitle1" fontWeight={800} color={dark ? 'white' : 'text.primary'}>
          Course Content
        </Typography>

        <Typography
          variant="caption"
          sx={{ color: dark ? 'rgba(255,255,255,0.5)' : 'text.secondary' }}
        >
          {completedCount}/{totalLessons} lessons completed
        </Typography>
      </Box>

      {course!.sections.map((section) => (
        <Box key={section.id}>
          <Box
            onClick={() => toggleSection(section.id)}
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              px: 2,
              py: 1.5,
              cursor: 'pointer',
              backgroundColor: dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
              borderBottom: '1px solid',
              borderColor: dark ? 'rgba(255,255,255,0.06)' : 'divider',
              '&:hover': {
                backgroundColor: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
              },
            }}
          >
            <Box>
              <Typography
                variant="body2"
                fontWeight={700}
                color={dark ? 'white' : 'text.primary'}
              >
                {section.title}
              </Typography>

              <Typography
                variant="caption"
                sx={{ color: dark ? 'rgba(255,255,255,0.4)' : 'text.secondary' }}
              >
                {section.lessons.filter((l) => isCompleted(l.id)).length}/{section.lessons.length}{' '}
                completed
              </Typography>
            </Box>

            {expandedSections.has(section.id) ? (
              <ExpandLessIcon sx={{ color: dark ? 'white' : 'text.secondary', fontSize: 18 }} />
            ) : (
              <ExpandMoreIcon sx={{ color: dark ? 'white' : 'text.secondary', fontSize: 18 }} />
            )}
          </Box>

          <Collapse in={expandedSections.has(section.id)}>
            {section.lessons.map((lesson) => {
              const done = isCompleted(lesson.id);
              const active = activeLesson?.id === lesson.id;

              return (
                <ListItemButton
                  key={lesson.id}
                  selected={active}
                  onClick={() => handleLessonClick(lesson)}
                  sx={{
                    pl: 2,
                    pr: 1.5,
                    py: 1,
                    backgroundColor: active
                      ? dark
                        ? 'rgba(164,53,240,0.15)'
                        : 'rgba(164,53,240,0.08)'
                      : undefined,
                    borderLeft: active ? '3px solid #A435F0' : '3px solid transparent',
                    borderBottom: '1px solid',
                    borderColor: dark ? 'rgba(255,255,255,0.04)' : 'divider',
                    '&:hover': {
                      backgroundColor: dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 30 }}>
                    {done ? (
                      <CheckCircleIcon sx={{ fontSize: 16, color: 'success.main' }} />
                    ) : (
                      <RadioButtonUncheckedIcon
                        sx={{
                          fontSize: 16,
                          color: dark ? 'rgba(255,255,255,0.3)' : 'text.disabled',
                        }}
                      />
                    )}
                  </ListItemIcon>

                  <ListItemText
                    primary={
                      <Typography
                        variant="caption"
                        fontWeight={active ? 700 : 500}
                        color={
                          dark ? (active ? 'white' : 'rgba(255,255,255,0.7)') : 'text.primary'
                        }
                        sx={{ lineHeight: 1.4 }}
                      >
                        {lesson.title}
                      </Typography>
                    }
                    secondary={
                      <Typography
                        variant="caption"
                        sx={{
                          color: dark ? 'rgba(255,255,255,0.35)' : 'text.secondary',
                          fontSize: 10,
                        }}
                      >
                        {fmtSeconds(lesson.duration)}
                      </Typography>
                    }
                  />

                  <Box
                    sx={{
                      color: dark ? 'rgba(255,255,255,0.3)' : 'text.disabled',
                      flexShrink: 0,
                    }}
                  >
                    {lesson.type === 'quiz' ? (
                      <QuizIcon sx={{ fontSize: 14 }} />
                    ) : lesson.type === 'article' ? (
                      <ArticleIcon sx={{ fontSize: 14 }} />
                    ) : (
                      <PlayCircleIcon sx={{ fontSize: 14 }} />
                    )}
                  </Box>
                </ListItemButton>
              );
            })}
          </Collapse>
        </Box>
      ))}
    </>
    );
  }

  // ─── Main render ───

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: dark ? '#0c0c0c' : '#1c1d1f',
      }}
    >
      {/* ── Top bar ── */}
      <Box
        sx={{
          backgroundColor: dark ? '#1c1c1c' : '#2d2f31',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          px: { xs: 1.5, sm: 2 },
          py: 1,
        }}
      >
        {isMobile ? (
          /* Mobile top bar */
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton
                onClick={() => navigate(`/course/${course.id}`)}
                sx={{ color: 'white', flexShrink: 0 }}
                size="small"
              >
                <ArrowBackIcon />
              </IconButton>

              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  variant="caption"
                  noWrap
                  sx={{ color: 'rgba(255,255,255,0.55)', display: 'block', lineHeight: 1.2, mb: 0.2 }}
                >
                  {course.title}
                </Typography>

                <Box
                  onClick={() => setTitleExpanded(!titleExpanded)}
                  sx={{ display: 'flex', alignItems: 'flex-start', gap: 0.5, cursor: 'pointer' }}
                >
                  <Typography
                    variant="body2"
                    fontWeight={700}
                    color="white"
                    sx={{
                      lineHeight: 1.35,
                      ...(titleExpanded
                        ? {}
                        : {
                            display: '-webkit-box',
                            WebkitLineClamp: 1,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                          }),
                    }}
                  >
                    {activeLesson?.title ?? 'Select a lesson'}
                  </Typography>

                  <ExpandCircleDownIcon
                    sx={{
                      fontSize: 16,
                      color: 'rgba(255,255,255,0.5)',
                      flexShrink: 0,
                      mt: 0.2,
                      transform: titleExpanded ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.2s',
                    }}
                  />
                </Box>
              </Box>

              <IconButton
                onClick={() => setCurriculumOpen(true)}
                size="small"
                sx={{
                  color: 'white',
                  flexShrink: 0,
                  backgroundColor: 'rgba(164,53,240,0.25)',
                  borderRadius: 2,
                  p: 0.8,
                }}
              >
                <MenuBookIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>

            {/* Mobile progress bar */}
            <Box sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                  flex: 1,
                  height: 4,
                  borderRadius: 4,
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  '& .MuiLinearProgress-bar': { backgroundColor: '#A435F0' },
                }}
              />

              <Typography
                variant="caption"
                sx={{ color: 'rgba(255,255,255,0.6)', whiteSpace: 'nowrap', fontSize: 11 }}
              >
                {progress}%
              </Typography>

              {enrollment?.certificate && (
                <EmojiEventsIcon sx={{ fontSize: 16, color: '#FFD700' }} />
              )}
            </Box>
          </Box>
        ) : (
          /* Desktop top bar */
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton
              onClick={() => navigate(`/course/${course.id}`)}
              sx={{ color: 'white' }}
              size="small"
            >
              <ArrowBackIcon />
            </IconButton>

            <Typography variant="body1" fontWeight={700} color="white" noWrap sx={{ flex: 1 }}>
              {course.title}
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                  width: 120,
                  height: 6,
                  borderRadius: 4,
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  '& .MuiLinearProgress-bar': { backgroundColor: '#A435F0' },
                }}
              />

              <Typography
                variant="caption"
                sx={{ color: 'rgba(255,255,255,0.7)', whiteSpace: 'nowrap' }}
              >
                {progress}% complete
              </Typography>
            </Box>

            {enrollment?.certificate && (
              <Chip
                icon={<EmojiEventsIcon />}
                label="Certified!"
                size="small"
                color="success"
                sx={{ fontWeight: 700 }}
              />
            )}
          </Box>
        )}
      </Box>

      {/* ── Main content: video + sidebar ── */}
      <Box sx={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Video area */}
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          {/* Video player */}
          <Box
            sx={{
              position: 'relative',
              backgroundColor: '#000',
              aspectRatio: '16/9',
              maxHeight: { xs: '40vh', md: '65vh' },
            }}
          >
            <Box
              component="img"
              src={THUMBNAIL}
              alt="lesson"
              sx={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }}
            />

            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <PlayCircleIcon sx={{ fontSize: 72, color: 'white', opacity: 0.9, mb: 1 }} />

              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                {activeLesson?.title ?? 'Select a lesson'}
              </Typography>
            </Box>

            {/* Progress bar at bottom of video */}
            <Box
              sx={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: 3,
                backgroundColor: 'rgba(255,255,255,0.2)',
              }}
            >
              <Box sx={{ height: '100%', width: '45%', backgroundColor: '#A435F0' }} />
            </Box>
          </Box>

          {/* Lesson info panel */}
          <Box
            sx={{ p: { xs: 2, sm: 3 }, backgroundColor: dark ? '#1a1a1a' : '#f7f9fa', flex: 1 }}
          >
            {activeLesson && (
              <>
                <Typography
                  variant="h5"
                  fontWeight={800}
                  mb={0.5}
                  color={dark ? 'white' : 'text.primary'}
                >
                  {activeLesson.title}
                </Typography>

                <Box
                  sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, flexWrap: 'wrap' }}
                >
                  <Chip
                    label={activeLesson.type}
                    size="small"
                    sx={{ textTransform: 'capitalize', fontWeight: 700 }}
                  />

                  <Typography
                    variant="caption"
                    sx={{ color: dark ? 'rgba(255,255,255,0.5)' : 'text.secondary' }}
                  >
                    Duration: {fmtSeconds(activeLesson.duration)}
                  </Typography>

                  {isCompleted(activeLesson.id) && (
                    <Chip
                      icon={<CheckCircleIcon />}
                      label="Completed"
                      size="small"
                      color="success"
                      sx={{ fontWeight: 700 }}
                    />
                  )}
                </Box>

                <Button
                  variant="contained"
                  onClick={handleComplete}
                  disabled={isCompleted(activeLesson.id)}
                  startIcon={<CheckCircleIcon />}
                  sx={{ borderRadius: 8 }}
                >
                  {isCompleted(activeLesson.id) ? 'Completed' : 'Mark as Complete'}
                </Button>
              </>
            )}
          </Box>
        </Box>

        {/* Desktop sidebar — curriculum */}
        <Box
          sx={{
            width: 340,
            flexShrink: 0,
            backgroundColor: dark ? '#1c1c1c' : '#ffffff',
            borderLeft: '1px solid rgba(255,255,255,0.08)',
            overflowY: 'auto',
            display: { xs: 'none', md: 'block' },
          }}
        >
          <CurriculumContent />
        </Box>
      </Box>

      {/* ── Mobile curriculum drawer ── */}
      <Drawer
        anchor="bottom"
        open={curriculumOpen}
        onClose={() => setCurriculumOpen(false)}
        PaperProps={{
          sx: {
            maxHeight: '80vh',
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
            backgroundColor: dark ? '#1c1c1c' : '#ffffff',
            backgroundImage: 'none',
          },
        }}
        sx={{ display: { md: 'none' } }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 2,
            pt: 1.5,
            pb: 0,
          }}
        >
          <Box
            sx={{
              width: 40,
              height: 4,
              borderRadius: 2,
              backgroundColor: 'rgba(128,128,128,0.3)',
              mx: 'auto',
            }}
          />
        </Box>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 2,
            py: 1,
          }}
        >
          <Typography
            variant="subtitle1"
            fontWeight={800}
            color={dark ? 'white' : 'text.primary'}
          >
            Course Content
          </Typography>

          <IconButton
            size="small"
            onClick={() => setCurriculumOpen(false)}
            sx={{ color: dark ? 'white' : 'text.secondary' }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <Box sx={{ overflowY: 'auto', pb: 2 }}>
          <CurriculumContent />
        </Box>
      </Drawer>
    </Box>
  );
};

