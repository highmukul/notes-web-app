// /src/pages/HomePage.jsx
import React from 'react';
import { Box, Container, Typography, Button, Grid, Paper } from '@mui/material';
import NotesIcon from '@mui/icons-material/Notes';
import AlarmIcon from '@mui/icons-material/Alarm';
import CategoryIcon from '@mui/icons-material/Category';
import SearchIcon from '@mui/icons-material/Search';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } },
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const featureCard = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export const HomePage = ({ onGetStarted }) => {
  const features = [
    { icon: <NotesIcon color="primary" />, title: 'Create Notes', description: 'Jot thoughts, ideas, tasks, and to‑dos with rich text and checklists.' },
    { icon: <AlarmIcon color="primary" />, title: 'Schedule Reminders', description: 'Set deadlines and get timely notifications for what matters.' },
    { icon: <CategoryIcon color="primary" />, title: 'Organize by Category', description: 'Group work by project, topic, or priority for clarity.' },
    { icon: <SearchIcon color="primary" />, title: 'Instant Search', description: 'Find anything in seconds across titles, content, and tags.' },
  ];

  return (
    <Box
      sx={{
        py: { xs: 6, md: 10 },
        background:
          'radial-gradient(1200px 500px at 10% 0%, rgba(0,229,255,0.12), transparent 60%), radial-gradient(1200px 500px at 90% 0%, rgba(179,157,219,0.10), transparent 60%)',
      }}
    >
      <Container maxWidth="lg">
        {/* Hero */}
        <Paper
          component={motion.div}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          elevation={0}
          sx={{
            p: { xs: 4, md: 6 },
            textAlign: 'center',
            borderRadius: 3,
            bgcolor: 'background.paper',
            backdropFilter: 'blur(12px)',
          }}
        >
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>
            Organize Your Life, Unleash Your Ideas
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.85, mb: 3 }}>
            Manage notes and reminders in one beautiful, lightning‑fast workspace.
          </Typography>
          <Button
            component={motion.button}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            variant="contained"
            size="large"
            onClick={onGetStarted}
            sx={{ borderRadius: 2 }}
          >
            Get Started
          </Button>
        </Paper>

        {/* Features */}
        <Box component={motion.div} variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }} sx={{ mt: { xs: 5, md: 7 } }}>
          <Typography component={motion.h2} variants={fadeUp} variant="h5" sx={{ mb: 2, textAlign: 'center' }}>
            Features
          </Typography>
          <Grid container spacing={2}>
            {features.map((feature, index) => (
              <Grid key={index} item xs={12} sm={6} md={3}>
                <Paper
                  component={motion.div}
                  variants={featureCard}
                  whileHover={{ y: -4 }}
                  sx={{ p: 3, borderRadius: 2, height: '100%' }}
                >
                  <Box sx={{ fontSize: 0, mb: 1 }}>{feature.icon}</Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Footer */}
        <Box component={motion.div} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} sx={{ textAlign: 'center', mt: 6, opacity: 0.8 }}>
          <Typography variant="body2">Developed by HighMukul</Typography>
          <Typography variant="body2">Contact: +91 8503046356</Typography>
        </Box>
      </Container>
    </Box>
  );
};
