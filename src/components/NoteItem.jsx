// /src/components/NoteItem.jsx
import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  FormGroup,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ArchiveIcon from '@mui/icons-material/Archive';
import UnarchiveIcon from '@mui/icons-material/Unarchive';
import EventIcon from '@mui/icons-material/Event';

export const NoteItem = ({ note, onArchive, onDelete, onEdit, onToggleChecklistItem }) => {
  const formattedDate =
    note.type === 'reminder' && note.schedule
      ? new Date(note.schedule).toLocaleString()
      : null;

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 2 }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', gap: 1, mb: 1, alignItems: 'center', flexWrap: 'wrap' }}>
          <Chip size="small" label={note.type === 'reminder' ? 'Reminder' : 'Note'} />
          {note.category && <Chip size="small" color="secondary" label={note.category} />}
          {formattedDate && (
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
              <EventIcon fontSize="small" />
              <Typography variant="caption">{formattedDate}</Typography>
            </Box>
          )}
        </Box>

        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
          {note.title}
        </Typography>

        {typeof note.content === 'string' && note.content && (
          <Box
            sx={{
              mb: 1,
              color: 'text.secondary',
              '& p': { m: 0 },
            }}
            dangerouslySetInnerHTML={{ __html: note.content }}
          />
        )}

        {note.checklist && note.checklist.length > 0 && (
          <FormGroup sx={{ mt: 1 }}>
            {note.checklist.map((item) => (
              <FormControlLabel
                key={item.id}
                control={
                  <Checkbox
                    checked={!!item.completed}
                    onChange={() => onToggleChecklistItem(note._id || note.id, item.id)}
                  />
                }
                label={item.text}
                sx={{
                  color: item.completed ? 'text.disabled' : 'text.primary',
                  textDecoration: item.completed ? 'line-through' : 'none',
                }}
              />
            ))}
          </FormGroup>
        )}
      </CardContent>

      <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
        <Button size="small" startIcon={<EditIcon />} onClick={() => onEdit(note)}>
          Edit
        </Button>
        <Box>
          <Button
            size="small"
            color="secondary"
            startIcon={note.isArchived ? <UnarchiveIcon /> : <ArchiveIcon />}
            onClick={() => onArchive(note._id || note.id)}
            sx={{ mr: 1 }}
          >
            {note.isArchived ? 'Unarchive' : 'Archive'}
          </Button>
          <Button size="small" color="error" startIcon={<DeleteIcon />} onClick={() => onDelete(note._id || note.id)}>
            Delete
          </Button>
        </Box>
      </CardActions>
    </Card>
  );
};
