import dbConnect from '../../../lib/dbConnect';
import User from '../../../models/User';
import bcrypt from 'bcryptjs';
import enableCors from '../../../lib/cors';

export default async function handler(req, res) {
  enableCors(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).end();

  try {
    await dbConnect();
    const { name, email, password } = req.body || {};
    if (!name || !email || !password)
      return res.status(400).json({ message: 'Missing fields' });

    if (await User.findOne({ email }))
      return res.status(409).json({ message: 'Email already registered' });

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hash });

    res.status(201).json({ id: user._id, name: user.name, email: user.email });
  } catch (e) {
    res.status(500).json({ message: 'Server error: ' + e.message });
  }
}
