// /src/components/Header.jsx
import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

export const Header = ({ onAddNew }) => (
  <Box
    component="header"
    sx={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      px: 2,
      py: 2,
      borderRadius: 2,
      bgcolor: 'background.paper',
    }}
  >
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700 }}>
        Notes & Reminders
      </Typography>
      <Typography variant="body2" sx={{ opacity: 0.8, mt: 0.5 }}>
        Your digital brain, organized.
      </Typography>
    </Box>
    <Button
      variant="contained"
      color="primary"
      startIcon={<AddIcon />}
      onClick={onAddNew}
      sx={{ py: 1.25, px: 3, borderRadius: 2 }}
    >
      Add New
    </Button>
  </Box>
);
