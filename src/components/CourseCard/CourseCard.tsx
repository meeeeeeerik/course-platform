import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  Tooltip,
  Rating,
  Avatar,
} from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { toggleWishlist } from '../../features/courses/coursesSlice';
import { CATEGORY_COLORS } from '../../theme';
import { fmtDuration, fmtStudents, fmtPrice, calcDiscount } from '../../utils/format';
import type { Course } from '../../types';

interface Props {
  course: Course;
  compact?: boolean;
}

export function CourseCard({ course, compact }: Props) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);
  const inWishlist = useAppSelector((s) => s.courses.wishlist.includes(course.id));
  const enrollment = useAppSelector((s) =>
    s.enrollment.enrollments.find((e) => e.courseId === course.id),
  );
  const dark = useAppSelector((s) => s.ui.darkMode);
  const catColor = CATEGORY_COLORS[course.category];
  const discount = calcDiscount(course.originalPrice, course.price);

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(toggleWishlist(course.id));
  };

  if (compact) {
    return (
      <Box
        onClick={() => navigate(`/course/${course.id}`)}
        sx={{
          display: 'flex',
          gap: 1.5,
          cursor: 'pointer',
          py: 1.5,
          borderBottom: '1px solid',
          borderColor: 'divider',
          '&:last-child': { borderBottom: 'none' },
          '&:hover .title': { color: 'primary.main' },
        }}
      >
        <Box sx={{ width: 80, height: 56, borderRadius: 1, overflow: 'hidden', flexShrink: 0 }}>
          <Box
            component="img"
            src={course.imageUrl}
            alt={course.title}
            sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            className="title"
            variant="body2"
            fontWeight={700}
            sx={{
              lineHeight: 1.3,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              transition: 'color 0.2s',
            }}
          >
            {course.title}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 0.5 }}>
            <Rating
              value={course.rating}
              precision={0.1}
              readOnly
              size="small"
              sx={{ '& .MuiRating-icon': { fontSize: 12 } }}
            />
            <Typography variant="caption" fontWeight={700} color="secondary">
              {fmtPrice(course.price)}
            </Typography>
          </Box>
        </Box>
      </Box>
    );
  }

  return (
    <Card
      onClick={() => navigate(`/course/${course.id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      sx={{
        cursor: 'pointer',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s, box-shadow 0.2s',
        transform: hovered ? 'translateY(-4px)' : 'none',
        boxShadow: hovered
          ? dark
            ? '0 12px 36px rgba(0,0,0,0.5)'
            : '0 12px 32px rgba(0,0,0,0.14)'
          : undefined,
      }}
    >
      {/* Thumbnail */}
      <Box sx={{ position: 'relative', paddingTop: '56%', overflow: 'hidden' }}>
        <CardMedia
          component="img"
          image={course.imageUrl}
          alt={course.title}
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.4s',
            transform: hovered ? 'scale(1.04)' : 'scale(1)',
          }}
        />
        {/* Badges */}
        <Box sx={{ position: 'absolute', top: 8, left: 8, display: 'flex', gap: 0.5 }}>
          {course.isBestseller && (
            <Chip
              label="Bestseller"
              size="small"
              sx={{
                backgroundColor: '#F69C08',
                color: 'white',
                fontWeight: 700,
                fontSize: 10,
                height: 20,
              }}
            />
          )}
          {course.isNew && (
            <Chip
              label="New"
              size="small"
              sx={{
                backgroundColor: '#1EA7A1',
                color: 'white',
                fontWeight: 700,
                fontSize: 10,
                height: 20,
              }}
            />
          )}
        </Box>
        {/* Discount */}
        {discount > 0 && (
          <Chip
            label={`-${discount}%`}
            size="small"
            sx={{
              position: 'absolute',
              top: 8,
              right: 40,
              backgroundColor: 'error.main',
              color: 'white',
              fontWeight: 800,
              fontSize: 11,
              height: 22,
            }}
          />
        )}
        {/* Wishlist */}
        <Tooltip title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}>
          <IconButton
            onClick={handleWishlist}
            size="small"
            sx={{
              position: 'absolute',
              top: 4,
              right: 4,
              backgroundColor: 'rgba(0,0,0,0.55)',
              backdropFilter: 'blur(8px)',
              color: inWishlist ? 'primary.main' : 'rgba(255,255,255,0.9)',
              '&:hover': { backgroundColor: 'rgba(0,0,0,0.75)' },
            }}
          >
            {inWishlist ? (
              <FavoriteIcon fontSize="small" />
            ) : (
              <FavoriteBorderIcon fontSize="small" />
            )}
          </IconButton>
        </Tooltip>
        {/* Progress bar if enrolled */}
        {enrollment && (
          <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
            <Box sx={{ height: 4, backgroundColor: 'rgba(0,0,0,0.4)' }}>
              <Box
                sx={{
                  height: '100%',
                  width: `${enrollment.progress}%`,
                  backgroundColor: 'primary.main',
                  transition: 'width 0.3s',
                }}
              />
            </Box>
          </Box>
        )}
      </Box>

      {/* Content */}
      <CardContent
        sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: { xs: 1.5, sm: 2 } }}
      >
        <Typography
          variant="body1"
          fontWeight={800}
          sx={{
            mb: 0.5,
            lineHeight: 1.3,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {course.title}
        </Typography>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            mb: 1,
            display: '-webkit-box',
            WebkitLineClamp: 1,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {course.subtitle}
        </Typography>

        {/* Instructor */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mb: 1 }}>
          <Avatar src={course.instructor.avatar} sx={{ width: 20, height: 20 }} />
          <Typography variant="caption" color="text.secondary">
            {course.instructor.name}
          </Typography>
        </Box>

        {/* Rating */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
          <Typography variant="caption" fontWeight={800} color="secondary.main">
            {course.rating}
          </Typography>
          <Rating
            value={course.rating}
            precision={0.1}
            readOnly
            size="small"
            sx={{ '& .MuiRating-icon': { fontSize: 13 } }}
          />
          <Typography variant="caption" color="text.secondary">
            ({fmtStudents(course.reviewCount)})
          </Typography>
        </Box>

        {/* Meta */}
        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', mb: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
            <AccessTimeIcon sx={{ fontSize: 13, color: 'text.disabled' }} />
            <Typography variant="caption" color="text.secondary">
              {fmtDuration(course.duration)}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
            <PlayCircleIcon sx={{ fontSize: 13, color: 'text.disabled' }} />
            <Typography variant="caption" color="text.secondary">
              {course.lessonCount} lessons
            </Typography>
          </Box>
          <Chip
            label={course.level}
            size="small"
            sx={{ height: 18, fontSize: 10, backgroundColor: `${catColor}18`, color: catColor }}
          />
        </Box>

        {/* Price */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 'auto' }}>
          <Typography variant="h6" fontWeight={900} color="text.primary">
            {fmtPrice(course.price)}
          </Typography>
          {course.originalPrice > course.price && (
            <Typography
              variant="body2"
              color="text.disabled"
              sx={{ textDecoration: 'line-through' }}
            >
              {fmtPrice(course.originalPrice)}
            </Typography>
          )}
          {enrollment && (
            <Chip
              label={`${enrollment.progress}% done`}
              size="small"
              color="primary"
              sx={{ ml: 'auto', height: 20, fontSize: 10 }}
            />
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
