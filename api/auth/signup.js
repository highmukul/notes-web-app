// /api/auth/signup.js
import dbConnect from '../_db.js';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import { signJWT, buildCookie } from './_utils.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  await dbConnect();

  const { email, password, name } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) return res.status(409).json({ error: 'Account already exists' });

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ email: email.toLowerCase(), passwordHash, name: name || '' });

  const token = signJWT({ uid: user._id.toString(), email: user.email });
  res.setHeader('Set-Cookie', buildCookie(token));
  return res.status(201).json({ uid: user._id, email: user.email, name: user.name });
}
