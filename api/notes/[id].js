// /api/notes/[id].js
import dbConnect from '../../_db.js';
import Note from '../../models/Note.js';

export default async function handler(req, res) {
  await dbConnect();
  const { id } = req.query;

  if (req.method === 'PUT') {
    const updated = await Note.findByIdAndUpdate(id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Not found' });
    return res.status(200).json(updated);
  }

  if (req.method === 'DELETE') {
    await Note.findByIdAndDelete(id);
    return res.status(204).end();
  }

  return res.status(405).json({ error: 'Method Not Allowed' });
}
