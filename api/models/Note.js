// /api/models/Note.js
import mongoose from 'mongoose';

const ChecklistItemSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    text: { type: String, required: true },
    completed: { type: Boolean, default: false },
  },
  { _id: false }
);

const NoteSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['note', 'reminder'], default: 'note' },
    title: { type: String, required: true },
    content: { type: mongoose.Schema.Types.Mixed, default: '' },
    category: { type: String, required: true },
    schedule: { type: Date },
    checklist: { type: [ChecklistItemSchema], default: [] },
    isArchived: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.Note || mongoose.model('Note', NoteSchema);
