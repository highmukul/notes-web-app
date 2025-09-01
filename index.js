import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// --- IN-MEMORY DATABASE ---
let notes = [
    {
        id: 1, title: "Meeting Prep",
        content: "<p>Review <strong>Q3 sales report</strong> and prepare slides.</p>",
        type: "note", category: "Work",
        checklist: [
            { id: 101, text: "Finalize presentation", completed: true },
            { id: 102, text: "Gather team feedback", completed: false },
        ],
        isArchived: false,
    },
    {
        id: 2, title: "Dentist Appointment", content: "<p>Appointment at 3 PM with Dr. Smith.</p>",
        type: "reminder", category: "Personal",
        schedule: new Date(Date.now() + 86400000).toISOString().slice(0, 16),
        checklist: [],
        isArchived: false,
    },
    {
        id: 3, title: "Archived Goal", content: "<p>This was a goal from last quarter.</p>",
        type: "note", category: "Home",
        checklist: [],
        isArchived: true,
    },
];

// --- API ROUTES ---

// GET active (non-archived) notes
app.get('/api/notes', (req, res) => {
    console.log('GET /api/notes -> Fetching active notes.');
    res.json(notes.filter(n => !n.isArchived));
});

// GET archived notes
app.get('/api/notes/archived', (req, res) => {
    console.log('GET /api/notes/archived -> Fetching archived notes.');
    res.json(notes.filter(n => n.isArchived));
});

// POST a new note
app.post('/api/notes', (req, res) => {
    const newNote = {
        id: Date.now(),
        checklist: [],
        isArchived: false,
        ...req.body
    };
    notes.push(newNote);
    console.log('POST /api/notes -> Added new note:', newNote.id);
    res.status(201).json(newNote);
});

// PUT (update) an existing note
app.put('/api/notes/:id', (req, res) => {
    const noteId = parseInt(req.params.id);
    const noteIndex = notes.findIndex(n => n.id === noteId);

    if (noteIndex > -1) {
        const updatedChecklist = req.body.checklist?.map(item => ({
            id: item.id || Date.now() + Math.random(),
            ...item
        })) || notes[noteIndex].checklist;

        notes[noteIndex] = { ...notes[noteIndex], ...req.body, checklist: updatedChecklist };
        console.log(`PUT /api/notes/${noteId} -> Updated note.`);
        res.json(notes[noteIndex]);
    } else {
        res.status(404).json({ message: "Note not found" });
    }
});

// PUT to toggle a note's archive status
app.put('/api/notes/:id/archive', (req, res) => {
    const noteId = parseInt(req.params.id);
    const noteIndex = notes.findIndex(n => n.id === noteId);
    if (noteIndex > -1) {
        notes[noteIndex].isArchived = !notes[noteIndex].isArchived;
        console.log(`PUT /api/notes/${noteId}/archive -> Toggled archive status to: ${notes[noteIndex].isArchived}`);
        res.status(200).json(notes[noteIndex]);
    } else {
        res.status(404).json({ message: "Note not found" });
    }
});


// DELETE a note
app.delete('/api/notes/:id', (req, res) => {
    const noteId = parseInt(req.params.id);
    const initialLength = notes.length;
    notes = notes.filter(n => n.id !== noteId);
    if (notes.length < initialLength) {
        console.log(`DELETE /api/notes/${noteId} -> Deleted note.`);
        res.status(204).send(); // Success, no content to send back
    } else {
        res.status(404).json({ message: "Note not found" });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});