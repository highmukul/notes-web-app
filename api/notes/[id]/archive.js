// /api/notes/[id]/archive.js
import dbConnect from '../../../_db.js';
import Note from '../../../models/Note.js';

export default async function handler(req, res) {
  await dbConnect();
  const { id } = req.query;

  if (req.method === 'PUT') {
    const note = await Note.findById(id);
    if (!note) return res.status(404).json({ error: 'Not found' });
    note.isArchived = !note.isArchived;
    await note.save();
    return res.status(200).json(note);
  }

  return res.status(405).json({ error: 'Method Not Allowed' });
}
