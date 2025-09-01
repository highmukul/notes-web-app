// /api/notes/index.js
import dbConnect from '../_db.js';
import Note from '../models/Note.js';

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === 'GET') {
    const { type } = req.query || {};
    const filter = { isArchived: false };
    if (type) filter.type = type;
    const notes = await Note.find(filter).sort({ updatedAt: -1 });
    return res.status(200).json(notes);
  }

  if (req.method === 'POST') {
    const created = await Note.create(req.body);
    return res.status(201).json(created);
  }

  return res.status(405).json({ error: 'Method Not Allowed' });
}
