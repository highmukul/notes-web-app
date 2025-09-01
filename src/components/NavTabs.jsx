// /src/components/NavTabs.jsx
import React from 'react';
import { Tabs, Tab, Paper } from '@mui/material';

export const NavTabs = ({ view, setView }) => {
  const handleChange = (event, newValue) => {
    setView(newValue);
  };

  return (
    <Paper sx={{ borderRadius: 2 }}>
      <Tabs
        value={view}
        onChange={handleChange}
        aria-label="navigation tabs"
        textColor="primary"
        indicatorColor="primary"
      >
        <Tab label="Notes" value="notes" />
        <Tab label="Reminders" value="reminders" />
        <Tab label="Archived" value="archived" />
      </Tabs>
    </Paper>
  );
};
