// /src/components/NoteModal.jsx
import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Box,
  ToggleButtonGroup, ToggleButton, Alert, List, ListItem, Checkbox, IconButton, Typography
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

export const NoteModal = ({ open, note, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    id: null,
    type: 'note',
    title: '',
    content: '',
    category: '',
    schedule: '',
    checklist: []
  });
  const [newChecklistItem, setNewChecklistItem] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setFormData({
      id: note?._id || note?.id || null,
      type: note?.type || 'note',
      title: note?.title || '',
      content: note?.content || '',
      category: note?.category || '',
      schedule: note?.schedule ? new Date(note.schedule).toISOString().slice(0, 16) : '',
      checklist: note?.checklist || [],
    });
    setError('');
  }, [note, open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContentChange = (content) => {
    setFormData((prev) => ({ ...prev, content }));
  };

  const handleAddChecklistItem = () => {
    if (newChecklistItem.trim() === '') return;
    const newItem = { id: Date.now(), text: newChecklistItem.trim(), completed: false };
    setFormData((prev) => ({ ...prev, checklist: [...prev.checklist, newItem] }));
    setNewChecklistItem('');
  };

  const handleToggleChecklistItem = (itemId) => {
    setFormData((prev) => ({
      ...prev,
      checklist: prev.checklist.map((item) =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      ),
    }));
  };

  const handleDeleteChecklistItem = (itemId) => {
    setFormData((prev) => ({
      ...prev,
      checklist: prev.checklist.filter((item) => item.id !== itemId),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.category.trim()) {
      setError('Title and Category are required.');
      return;
    }
    setError('');
    const payload = {
      ...formData,
      schedule: formData.type === 'reminder' && formData.schedule ? new Date(formData.schedule) : null,
    };
    onSave(payload);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>{formData.id ? 'Edit' : 'Create'} Note</DialogTitle>
      <DialogContent dividers>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <ToggleButtonGroup
          color="primary"
          value={formData.type}
          exclusive
          onChange={(_, type) => type && setFormData((p) => ({ ...p, type }))}
          sx={{ mb: 2 }}
        >
          <ToggleButton value="note">Note</ToggleButton>
          <ToggleButton value="reminder">Reminder</ToggleButton>
        </ToggleButtonGroup>

        {formData.type === 'reminder' && (
          <TextField
            type="datetime-local"
            fullWidth
            label="Schedule"
            name="schedule"
            value={formData.schedule}
            onChange={handleChange}
            sx={{ mb: 2 }}
            InputLabelProps={{ shrink: true }}
          />
        )}

        <TextField
          fullWidth
          label="Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth
          label="Category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />

        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>Content</Typography>
          <ReactQuill theme="snow" value={formData.content} onChange={handleContentChange} />
        </Box>

        <Box sx={{ mb: 1 }}>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>Checklist</Typography>
          <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Add checklist item"
              value={newChecklistItem}
              onChange={(e) => setNewChecklistItem(e.target.value)}
            />
            <Button variant="outlined" onClick={handleAddChecklistItem}>Add</Button>
          </Box>
          <List dense>
            {formData.checklist.map((item) => (
              <ListItem
                key={item.id}
                secondaryAction={
                  <IconButton edge="end" aria-label="delete" onClick={() => handleDeleteChecklistItem(item.id)}>
                    <DeleteIcon />
                  </IconButton>
                }
              >
                <Checkbox
                  edge="start"
                  checked={!!item.completed}
                  tabIndex={-1}
                  disableRipple
                  onChange={() => handleToggleChecklistItem(item.id)}
                />
                <Typography
                  sx={{
                    color: item.completed ? 'text.disabled' : 'text.primary',
                    textDecoration: item.completed ? 'line-through' : 'none',
                  }}
                >
                  {item.text}
                </Typography>
              </ListItem>
            ))}
          </List>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>Save</Button>
      </DialogActions>
    </Dialog>
  );
};
