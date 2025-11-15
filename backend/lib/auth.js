import jwt from 'jsonwebtoken';

export function requireAuth(req, res) {
  const hdr = req.headers.authorization || '';
  const token = hdr.startsWith('Bearer ') ? hdr.slice(7) : null;
  if (!token) {
    res.status(401).json({ message: 'Missing token' });
    return null;
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded; // { id, email }
  } catch (e) {
    res.status(401).json({ message: 'Invalid token' });
    return null;
  }
}

export function requireAdmin(req, res) {
  const secret = req.headers['x-admin-secret'];
  if (!secret || secret !== process.env.ADMIN_SECRET) {
    res.status(403).json({ message: 'Admin secret invalid' });
    return false;
  }
  return true;
}
