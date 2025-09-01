// /src/components/Sidebar.jsx
import React from 'react';
import { Paper, Typography, List, ListItemButton, ListItemText, ListItemIcon } from '@mui/material';
import CategoryIcon from '@mui/icons-material/Category';

export const Sidebar = ({ categories, selectedCategory, setSelectedCategory }) => (
  <Paper sx={{ p: 2, borderRadius: 2 }}>
    <Typography variant="h6" sx={{ mb: 1 }}>
      Categories
    </Typography>
    <List dense>
      {categories.map((category) => {
        const selected = selectedCategory === category;
        return (
          <ListItemButton
            key={category}
            selected={selected}
            onClick={() => setSelectedCategory(category)}
            sx={{ borderRadius: 1 }}
          >
            <ListItemIcon sx={{ minWidth: 36 }}>
              <CategoryIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText primary={category} />
          </ListItemButton>
        );
      })}
    </List>
  </Paper>
);
