// /src/pages/NotesApp.jsx
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Container, Grid, Box, keyframes } from '@mui/material';
import { Header } from '../components/Header';
import { Sidebar } from '../components/Sidebar';
import { NoteList } from '../components/NoteList';
import { NoteModal } from '../components/NoteModal';
import { SearchBar } from '../components/SearchBar';
import { NavTabs } from '../components/NavTabs';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const gradientAnimation = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

export const NotesApp = () => {
  const [notes, setNotes] = useState([]);
  const [view, setView] = useState('notes'); // 'notes' | 'reminders' | 'archived'
  const [modal, setModal] = useState({ isOpen: false, note: null });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const fetchNotes = useCallback(async () => {
    const url =
      view === 'archived'
        ? `${API_BASE_URL}/notes/archived`
        : `${API_BASE_URL}/notes${view === 'reminders' ? '?type=reminder' : '?type=note'}`;

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      setNotes(data);
    } catch (error) {
      console.error('Failed to fetch notes:', error);
      setNotes([]);
    }
  }, [view]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleSaveNote = async (noteToSave) => {
    const isUpdating = !!noteToSave.id;
    const url = isUpdating ? `${API_BASE_URL}/notes/${noteToSave.id}` : `${API_BASE_URL}/notes`;
    const method = isUpdating ? 'PUT' : 'POST';
    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(noteToSave),
      });
      if (!response.ok) throw new Error('Failed to save note');
      await fetchNotes();
    } catch (error) {
      console.error('Error saving note:', error);
    } finally {
      setModal({ isOpen: false, note: null });
    }
  };

  const handleArchiveNote = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/notes/${id}/archive`, { method: 'PUT' });
      if (!response.ok) throw new Error('Failed to archive note');
      await fetchNotes();
    } catch (error) {
      console.error('Error archiving note:', error);
    }
  };

  const handleDeleteNote = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/notes/${id}`, { method: 'DELETE' });
      if (!response.ok && response.status !== 204) throw new Error('Failed to delete note');
      await fetchNotes();
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

  const handleToggleChecklistItem = async (noteId, itemId) => {
    const noteToUpdate = notes.find((n) => n.id === noteId || n._id === noteId);
    if (!noteToUpdate) return;
    const updatedChecklist = (noteToUpdate.checklist || []).map((item) =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );
    const updatedNote = { ...noteToUpdate, checklist: updatedChecklist };
    const id = noteToUpdate.id || noteToUpdate._id;

    try {
      await fetch(`${API_BASE_URL}/notes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedNote),
      });
      await fetchNotes();
    } catch (error) {
      console.error('Error toggling checklist item:', error);
    }
  };

  const categories = useMemo(
    () => ['All', ...new Set(notes.map((n) => n.category).filter(Boolean))],
    [notes]
  );

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchesCategory = selectedCategory === 'All' || note.category === selectedCategory;
      const contentStr = typeof note.content === 'string' ? note.content : '';
      const matchesSearch =
        searchTerm === '' ||
        note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contentStr.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [notes, searchTerm, selectedCategory]);

  const headerTitle =
    view === 'archived' ? 'Archived' : view === 'reminders' ? 'Reminders' : 'Notes';

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background:
          'linear-gradient(135deg, rgba(10,25,41,1) 0%, rgba(20,40,60,1) 50%, rgba(10,25,41,1) 100%)',
        backgroundSize: '200% 200%',
        animation: `${gradientAnimation} 18s ease infinite`,
        py: 4,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          <Grid item xs={12} md={3}>
            <Sidebar
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />
          </Grid>
          <Grid item xs={12} md={9}>
            <Header onAddNew={() => setModal({ isOpen: true, note: null })} />
            <Box
              sx={{
                mt: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                flexWrap: 'wrap',
                justifyContent: 'space-between',
              }}
            >
              <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
              <NavTabs view={view} setView={setView} />
            </Box>
            <Box sx={{ mt: 3 }}>
              <NoteList
                notes={filteredNotes}
                title={headerTitle}
                onEdit={(note) => setModal({ isOpen: true, note })}
                onDelete={handleDeleteNote}
                onArchive={handleArchiveNote}
                onToggleChecklistItem={handleToggleChecklistItem}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>

      <NoteModal
        open={modal.isOpen}
        note={modal.note}
        onSave={handleSaveNote}
        onClose={() => setModal({ isOpen: false, note: null })}
      />
    </Box>
  );
};
