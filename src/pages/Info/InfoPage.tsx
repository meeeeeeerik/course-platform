import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Grid,
  Avatar,
  Chip,
  Button,
  TextField,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SchoolIcon from '@mui/icons-material/School';
import EmailIcon from '@mui/icons-material/Email';
import ChatIcon from '@mui/icons-material/Chat';
import { useAppSelector } from '../../app/hooks';

type PageConfig = {
  title: string;
  subtitle: string;
  content: React.ReactNode;
};

function TeamMembers() {
  return (
  <Grid container spacing={3} sx={{ mt: 2 }}>
    {[
      { name: 'Elena Kovaleva', role: 'CEO & Co-founder', img: 'https://i.pravatar.cc/150?img=47' },
      { name: 'Marcus Rivera', role: 'CTO & Co-founder', img: 'https://i.pravatar.cc/150?img=68' },
      { name: 'Sarah Chen', role: 'Head of Design', img: 'https://i.pravatar.cc/150?img=25' },
      {
        name: 'Alex Johnson',
        role: 'Head of Engineering',
        img: 'https://i.pravatar.cc/150?img=11',
      },
    ].map((m) => (
      <Grid item xs={6} sm={3} key={m.name} sx={{ textAlign: 'center' }}>
        <Avatar src={m.img} sx={{ width: 80, height: 80, mx: 'auto', mb: 1 }} />
        <Typography variant="body2" fontWeight={700}>
          {m.name}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {m.role}
        </Typography>
      </Grid>
    ))}
  </Grid>
  );
}

function usePageContent(slug: string | undefined, dark: boolean): PageConfig {
  const textColor = dark ? 'rgba(255,255,255,0.75)' : 'text.secondary';

  switch (slug) {
    case 'about':
      return {
        title: 'About Learnify',
        subtitle: 'Our mission is to improve lives through learning.',
        content: (
          <Box>
            <Typography variant="body1" color={textColor} sx={{ lineHeight: 1.9, mb: 3 }}>
              Learnify was founded in 2020 with a simple goal: make world-class education accessible
              to everyone, everywhere. Today, we connect millions of students with expert
              instructors across thousands of courses in every field imaginable.
            </Typography>
            <Grid container spacing={3} sx={{ mb: 4 }}>
              {[
                { value: '75,000+', label: 'Courses' },
                { value: '290M+', label: 'Students' },
                { value: '74,000+', label: 'Instructors' },
                { value: '65+', label: 'Languages' },
              ].map((s) => (
                <Grid item xs={6} sm={3} key={s.label}>
                  <Box
                    sx={{
                      textAlign: 'center',
                      p: 2,
                      borderRadius: 3,
                      backgroundColor: dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
                    }}
                  >
                    <Typography variant="h4" fontWeight={900} color="primary">
                      {s.value}
                    </Typography>
                    <Typography variant="body2" color={textColor}>
                      {s.label}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
            <Typography variant="h5" fontWeight={800} sx={{ mb: 1 }}>
              Our Team
            </Typography>
            <TeamMembers />
          </Box>
        ),
      };

    case 'careers':
      return {
        title: 'Careers at Learnify',
        subtitle: 'Join us and help shape the future of education.',
        content: (
          <Box>
            <Typography variant="body1" color={textColor} sx={{ lineHeight: 1.9, mb: 4 }}>
              We're a fast-growing team of passionate educators, engineers, designers, and business
              builders. If you care deeply about learning and want to make a global impact, we'd
              love to hear from you.
            </Typography>
            <Typography variant="h5" fontWeight={800} sx={{ mb: 2 }}>
              Open Positions
            </Typography>
            <Grid container spacing={2}>
              {[
                { role: 'Senior Frontend Engineer', dept: 'Engineering', location: 'Remote' },
                { role: 'Product Designer', dept: 'Design', location: 'Remote / Berlin' },
                { role: 'Content Strategist', dept: 'Marketing', location: 'Remote' },
                { role: 'Data Scientist', dept: 'Analytics', location: 'San Francisco' },
                { role: 'Instructor Success Manager', dept: 'Operations', location: 'Remote' },
              ].map((j) => (
                <Grid item xs={12} key={j.role}>
                  <Box
                    sx={{
                      p: 2.5,
                      borderRadius: 3,
                      border: dark
                        ? '1px solid rgba(255,255,255,0.1)'
                        : '1px solid rgba(0,0,0,0.1)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 1,
                    }}
                  >
                    <Box>
                      <Typography variant="body1" fontWeight={700}>
                        {j.role}
                      </Typography>
                      <Typography variant="caption" color={textColor}>
                        {j.dept} · {j.location}
                      </Typography>
                    </Box>
                    <Button variant="outlined" size="small" sx={{ borderRadius: 6 }}>
                      Apply
                    </Button>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        ),
      };

    case 'blog':
      return {
        title: 'Learnify Blog',
        subtitle: 'Insights on learning, technology, and career growth.',
        content: (
          <Grid container spacing={3}>
            {[
              {
                title: '10 Tips to Learn Programming Faster',
                category: 'Learning',
                date: 'May 3, 2025',
                img: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400',
              },
              {
                title: 'How to Build a Portfolio That Gets You Hired',
                category: 'Career',
                date: 'April 20, 2025',
                img: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400',
              },
              {
                title: 'The Future of Online Education in 2025',
                category: 'Industry',
                date: 'April 10, 2025',
                img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400',
              },
              {
                title: 'Why TypeScript Is Worth Learning in 2025',
                category: 'Development',
                date: 'March 28, 2025',
                img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400',
              },
              {
                title: 'UI/UX Trends That Will Dominate This Year',
                category: 'Design',
                date: 'March 15, 2025',
                img: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400',
              },
              {
                title: 'Data Science vs Machine Learning: What to Learn First',
                category: 'Data Science',
                date: 'March 1, 2025',
                img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400',
              },
            ].map((post) => (
              <Grid item xs={12} sm={6} md={4} key={post.title}>
                <Box
                  sx={{
                    borderRadius: 3,
                    overflow: 'hidden',
                    border: dark
                      ? '1px solid rgba(255,255,255,0.08)'
                      : '1px solid rgba(0,0,0,0.08)',
                    cursor: 'pointer',
                    '&:hover': { transform: 'translateY(-2px)', boxShadow: 4 },
                    transition: 'all 0.2s',
                  }}
                >
                  <Box
                    component="img"
                    src={post.img}
                    alt={post.title}
                    sx={{ width: '100%', height: 160, objectFit: 'cover' }}
                  />
                  <Box sx={{ p: 2 }}>
                    <Chip
                      label={post.category}
                      size="small"
                      color="primary"
                      variant="outlined"
                      sx={{ mb: 1, fontSize: 11 }}
                    />
                    <Typography variant="body2" fontWeight={700} sx={{ mb: 0.5, lineHeight: 1.5 }}>
                      {post.title}
                    </Typography>
                    <Typography variant="caption" color={textColor}>
                      {post.date}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        ),
      };

    case 'press':
      return {
        title: 'Press & Media',
        subtitle: 'Latest news and media resources from Learnify.',
        content: (
          <Box>
            <Typography variant="body1" color={textColor} sx={{ lineHeight: 1.9, mb: 4 }}>
              For press inquiries, partnership opportunities, or media kits, please contact our
              communications team at{' '}
              <Typography component="span" color="primary" fontWeight={700}>
                press@learnify.com
              </Typography>
              .
            </Typography>
            <Typography variant="h5" fontWeight={800} sx={{ mb: 2 }}>
              Recent Coverage
            </Typography>
            <Grid container spacing={2}>
              {[
                {
                  outlet: 'TechCrunch',
                  headline: 'Learnify raises $120M to expand its online learning platform globally',
                  date: 'April 2025',
                },
                {
                  outlet: 'Forbes',
                  headline: 'How Learnify is democratizing education for 290 million learners',
                  date: 'March 2025',
                },
                {
                  outlet: 'Wired',
                  headline:
                    "The edtech startup that's giving Coursera and Udemy a run for their money",
                  date: 'February 2025',
                },
                {
                  outlet: 'Bloomberg',
                  headline:
                    'Learnify partners with Fortune 500 companies for corporate training programs',
                  date: 'January 2025',
                },
              ].map((item) => (
                <Grid item xs={12} key={item.headline}>
                  <Box
                    sx={{
                      p: 2.5,
                      borderRadius: 3,
                      border: dark
                        ? '1px solid rgba(255,255,255,0.1)'
                        : '1px solid rgba(0,0,0,0.1)',
                    }}
                  >
                    <Typography variant="overline" color="primary" fontWeight={700}>
                      {item.outlet}
                    </Typography>
                    <Typography variant="body2" fontWeight={600} sx={{ my: 0.5 }}>
                      {item.headline}
                    </Typography>
                    <Typography variant="caption" color={textColor}>
                      {item.date}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        ),
      };

    case 'affiliates':
      return {
        title: 'Affiliate Program',
        subtitle: 'Earn money by promoting world-class courses.',
        content: (
          <Box>
            <Grid container spacing={3} sx={{ mb: 4 }}>
              {[
                { value: '15%', label: 'Commission rate' },
                { value: '30 days', label: 'Cookie window' },
                { value: '$50', label: 'Minimum payout' },
                { value: '190+', label: 'Countries supported' },
              ].map((s) => (
                <Grid item xs={6} sm={3} key={s.label}>
                  <Box
                    sx={{
                      textAlign: 'center',
                      p: 2,
                      borderRadius: 3,
                      backgroundColor: dark ? 'rgba(164,53,240,0.12)' : 'rgba(164,53,240,0.06)',
                    }}
                  >
                    <Typography variant="h4" fontWeight={900} color="primary">
                      {s.value}
                    </Typography>
                    <Typography variant="body2" color={textColor}>
                      {s.label}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
            <Typography variant="body1" color={textColor} sx={{ lineHeight: 1.9, mb: 3 }}>
              Join thousands of content creators, bloggers, and educators who earn passive income by
              referring learners to Learnify. Our affiliate program is free to join and offers some
              of the best rates in the industry.
            </Typography>
            <Button variant="contained" size="large" sx={{ borderRadius: 8, px: 5 }}>
              Join the Program
            </Button>
          </Box>
        ),
      };

    case 'help':
      return {
        title: 'Help Center',
        subtitle: 'Find answers to your questions.',
        content: (
          <Box>
            <Grid container spacing={2} sx={{ mb: 4 }}>
              {[
                {
                  icon: <EmailIcon />,
                  title: 'Email Support',
                  desc: 'Get a response within 24 hours',
                  action: 'Send Email',
                },
                {
                  icon: <ChatIcon />,
                  title: 'Live Chat',
                  desc: 'Available Mon–Fri, 9am–6pm UTC',
                  action: 'Start Chat',
                },
              ].map((ch) => (
                <Grid item xs={12} sm={6} key={ch.title}>
                  <Box
                    sx={{
                      p: 3,
                      borderRadius: 3,
                      border: dark
                        ? '1px solid rgba(255,255,255,0.1)'
                        : '1px solid rgba(0,0,0,0.1)',
                      display: 'flex',
                      gap: 2,
                      alignItems: 'flex-start',
                    }}
                  >
                    <Box sx={{ color: 'primary.main', mt: 0.3 }}>{ch.icon}</Box>
                    <Box>
                      <Typography variant="body1" fontWeight={700}>
                        {ch.title}
                      </Typography>
                      <Typography
                        variant="caption"
                        color={textColor}
                        sx={{ display: 'block', mb: 1 }}
                      >
                        {ch.desc}
                      </Typography>
                      <Button variant="outlined" size="small" sx={{ borderRadius: 6 }}>
                        {ch.action}
                      </Button>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
            <Typography variant="h5" fontWeight={800} sx={{ mb: 2 }}>
              Frequently Asked Questions
            </Typography>
            {[
              {
                q: 'How do I enroll in a course?',
                a: 'Browse any course and click "Enroll Now". If the course is free, you\'ll get instant access. For paid courses, complete the checkout process and you\'ll be enrolled immediately.',
              },
              {
                q: 'Can I get a refund?',
                a: "Yes! We offer a 30-day money-back guarantee on all paid courses. If you're not satisfied, contact our support team within 30 days of purchase.",
              },
              {
                q: 'How do I access my courses on mobile?',
                a: 'You can access all your courses directly in the browser on any mobile device. We also have a mobile-optimized experience built in.',
              },
              {
                q: 'Do I get a certificate after completing a course?',
                a: "Yes! After completing all lessons in a course, you'll receive a certificate of completion that you can share on LinkedIn or add to your resume.",
              },
              {
                q: 'Can I download course videos for offline viewing?',
                a: 'Video download is available for enrolled students in select courses. Look for the download icon next to lesson videos.',
              },
            ].map((faq) => (
              <Accordion
                key={faq.q}
                disableGutters
                elevation={0}
                sx={{
                  border: dark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
                  borderRadius: '12px !important',
                  mb: 1,
                  '&:before': { display: 'none' },
                }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography variant="body2" fontWeight={700}>
                    {faq.q}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body2" color={textColor} sx={{ lineHeight: 1.8 }}>
                    {faq.a}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        ),
      };

    case 'contact':
      return {
        title: 'Contact Us',
        subtitle: "We'd love to hear from you.",
        content: (
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" fontWeight={800} sx={{ mb: 2 }}>
                Send a Message
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField label="Your Name" fullWidth size="small" />
                <TextField label="Email Address" fullWidth size="small" />
                <TextField label="Subject" fullWidth size="small" />
                <TextField label="Message" fullWidth multiline rows={5} />
                <Button variant="contained" sx={{ borderRadius: 8, py: 1.2 }}>
                  Send Message
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" fontWeight={800} sx={{ mb: 2 }}>
                Get in Touch
              </Typography>
              {[
                { label: 'General Inquiries', value: 'hello@learnify.com' },
                { label: 'Press & Media', value: 'press@learnify.com' },
                { label: 'Partnerships', value: 'partners@learnify.com' },
                { label: 'Instructor Support', value: 'instructors@learnify.com' },
              ].map((c) => (
                <Box key={c.label} sx={{ mb: 2 }}>
                  <Typography variant="caption" color={textColor} sx={{ display: 'block' }}>
                    {c.label}
                  </Typography>
                  <Typography variant="body2" fontWeight={700} color="primary">
                    {c.value}
                  </Typography>
                </Box>
              ))}
            </Grid>
          </Grid>
        ),
      };

    case 'privacy':
      return {
        title: 'Privacy Policy',
        subtitle: 'Last updated: May 1, 2025',
        content: (
          <Box>
            {[
              {
                title: '1. Information We Collect',
                body: 'We collect information you provide directly to us, such as when you create an account, enroll in a course, or contact us for support. This includes your name, email address, payment information, and course activity.',
              },
              {
                title: '2. How We Use Your Information',
                body: 'We use the information we collect to provide, maintain, and improve our services, process transactions, send you technical notices and support messages, and respond to your comments and questions.',
              },
              {
                title: '3. Information Sharing',
                body: 'We do not sell, trade, or otherwise transfer your personal information to outside parties without your consent, except to provide our services or as required by law.',
              },
              {
                title: '4. Data Security',
                body: 'We take reasonable measures to help protect information about you from loss, theft, misuse, unauthorized access, disclosure, alteration, and destruction. All payment information is encrypted using SSL technology.',
              },
              {
                title: '5. Cookies',
                body: 'We use cookies and similar tracking technologies to track activity on our platform and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.',
              },
              {
                title: '6. Contact Us',
                body: 'If you have any questions about this Privacy Policy, please contact us at privacy@learnify.com.',
              },
            ].map((section) => (
              <Box key={section.title} sx={{ mb: 3 }}>
                <Typography variant="h6" fontWeight={800} sx={{ mb: 1 }}>
                  {section.title}
                </Typography>
                <Typography variant="body2" color={textColor} sx={{ lineHeight: 1.9 }}>
                  {section.body}
                </Typography>
              </Box>
            ))}
          </Box>
        ),
      };

    case 'terms':
      return {
        title: 'Terms of Service',
        subtitle: 'Last updated: May 1, 2025',
        content: (
          <Box>
            {[
              {
                title: '1. Acceptance of Terms',
                body: 'By accessing and using Learnify, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use this service.',
              },
              {
                title: '2. Use License',
                body: "Permission is granted to temporarily download one copy of the materials on Learnify's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.",
              },
              {
                title: '3. Course Content',
                body: 'All course content on Learnify is for personal educational use only. You may not reproduce, distribute, or create derivative works from course content without the express written consent of the content creator.',
              },
              {
                title: '4. User Accounts',
                body: 'You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account.',
              },
              {
                title: '5. Refund Policy',
                body: 'We offer a 30-day money-back guarantee on paid courses. Refund requests must be submitted within 30 days of purchase and may be subject to review.',
              },
              {
                title: '6. Governing Law',
                body: 'These terms shall be governed by the laws of the State of California, United States, without regard to its conflict of law provisions.',
              },
            ].map((section) => (
              <Box key={section.title} sx={{ mb: 3 }}>
                <Typography variant="h6" fontWeight={800} sx={{ mb: 1 }}>
                  {section.title}
                </Typography>
                <Typography variant="body2" color={textColor} sx={{ lineHeight: 1.9 }}>
                  {section.body}
                </Typography>
              </Box>
            ))}
          </Box>
        ),
      };

    case 'cookies':
      return {
        title: 'Cookie Settings',
        subtitle: 'Manage your cookie preferences.',
        content: (
          <Box>
            <Typography variant="body1" color={textColor} sx={{ lineHeight: 1.9, mb: 3 }}>
              We use cookies to improve your experience on Learnify. Below you can manage which
              types of cookies you allow us to use.
            </Typography>
            {[
              {
                name: 'Essential Cookies',
                desc: 'Required for the website to function. Cannot be disabled.',
                required: true,
              },
              {
                name: 'Analytics Cookies',
                desc: 'Help us understand how visitors interact with our platform.',
                required: false,
              },
              {
                name: 'Marketing Cookies',
                desc: 'Used to deliver relevant ads and track ad campaigns.',
                required: false,
              },
              {
                name: 'Preference Cookies',
                desc: 'Remember your settings and personalization choices.',
                required: false,
              },
            ].map((cookie) => (
              <Box
                key={cookie.name}
                sx={{
                  p: 2.5,
                  mb: 1.5,
                  borderRadius: 3,
                  border: dark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 1,
                }}
              >
                <Box>
                  <Typography variant="body2" fontWeight={700}>
                    {cookie.name}
                  </Typography>
                  <Typography variant="caption" color={textColor}>
                    {cookie.desc}
                  </Typography>
                </Box>
                <Chip
                  label={cookie.required ? 'Always On' : 'Optional'}
                  size="small"
                  color={cookie.required ? 'success' : 'default'}
                  variant={cookie.required ? 'filled' : 'outlined'}
                />
              </Box>
            ))}
            <Button variant="contained" sx={{ mt: 2, borderRadius: 8, px: 5 }}>
              Save Preferences
            </Button>
          </Box>
        ),
      };

    default:
      return { title: 'Page Not Found', subtitle: '', content: null };
  }
};

export function InfoPage() {
  const { pathname } = useLocation();
  const slug = pathname.replace('/', '');
  const dark = useAppSelector((s) => s.ui.darkMode);
  const { title, subtitle, content } = usePageContent(slug, dark);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  return (
    <Box>
      <Box
        sx={{
          background: dark
            ? 'linear-gradient(135deg, #1a0533 0%, #0c0c0c 60%)'
            : 'linear-gradient(135deg, #f3e8ff 0%, #f7f9fa 60%)',
          py: { xs: 5, md: 8 },
          borderBottom: dark ? '1px solid rgba(164,53,240,0.2)' : '1px solid rgba(164,53,240,0.1)',
        }}
      >
        <Container maxWidth="md">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <SchoolIcon sx={{ color: 'primary.main' }} />
            <Typography variant="overline" color="primary" fontWeight={700} letterSpacing={2}>
              Learnify
            </Typography>
          </Box>
          <Typography
            variant="h3"
            fontWeight={900}
            sx={{ mb: 1, fontSize: { xs: '1.8rem', md: '2.5rem' } }}
          >
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="h6" color="text.secondary" fontWeight={400}>
              {subtitle}
            </Typography>
          )}
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
        {content}
      </Container>
    </Box>
  );
};

