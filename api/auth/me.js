// /api/auth/me.js
import dbConnect from '../_db.js';
import User from '../models/User.js';
import { verifyJWT } from './_utils.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method Not Allowed' });
  await dbConnect();

  const token = req.cookies?.token;
  if (!token) return res.status(200).json({ authenticated: false });

  try {
    const payload = verifyJWT(token);
    const user = await User.findById(payload.uid).select('email name');
    if (!user) return res.status(200).json({ authenticated: false });
    return res.status(200).json({ authenticated: true, user: { uid: user._id, email: user.email, name: user.name } });
  } catch {
    return res.status(200).json({ authenticated: false });
  }
}
