// /api/notes/archived.js
import dbConnect from '../_db.js';
import Note from '../models/Note.js';

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === 'GET') {
    const notes = await Note.find({ isArchived: true }).sort({ updatedAt: -1 });
    return res.status(200).json(notes);
  }

  return res.status(405).json({ error: 'Method Not Allowed' });
}
