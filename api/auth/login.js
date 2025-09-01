// /api/auth/login.js
import dbConnect from '../_db.js';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import { signJWT, buildCookie } from './_utils.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  await dbConnect();

  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

  const token = signJWT({ uid: user._id.toString(), email: user.email });
  res.setHeader('Set-Cookie', buildCookie(token));
  return res.status(200).json({ uid: user._id, email: user.email, name: user.name });
}
