// /api/auth/logout.js
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  const isProd = process.env.NODE_ENV === 'production' || process.env.VERCEL_ENV === 'production';
  // Expire cookie
  const parts = [
    'token=',
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0',
    isProd ? 'Secure' : '',
  ].filter(Boolean);
  res.setHeader('Set-Cookie', parts.join('; '));
  return res.status(200).json({ ok: true });
}
