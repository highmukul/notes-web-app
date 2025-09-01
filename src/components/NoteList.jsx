// /src/components/NoteList.jsx
import React from 'react';
import { Grid, Typography, Paper, Box } from '@mui/material';
import { NoteItem } from './NoteItem';

export const NoteList = ({ notes, onDelete, onEdit, onArchive, onToggleChecklistItem, title }) => {
  if (!notes || notes.length === 0) {
    return (
      <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 2 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          No {title.toLowerCase()} found.
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Try a different search or category!
        </Typography>
      </Paper>
    );
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>
        {title}
      </Typography>
      <Grid container spacing={2}>
        {notes.map((note) => (
          <Grid key={note._id || note.id} item xs={12} sm={6} md={4}>
            <NoteItem
              note={note}
              onDelete={onDelete}
              onEdit={onEdit}
              onArchive={onArchive}
              onToggleChecklistItem={onToggleChecklistItem}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};
