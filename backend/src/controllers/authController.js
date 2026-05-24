import { User } from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';

export async function signup(req, res) {
  const { name, email, password, role } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: 'Email already registered' });

  const user = await User.create({ name, email, password, role: role || 'student' });
  const token = generateToken({ id: user._id, role: user.role });
  res.status(201).json({ token, user: { id: user._id, name: user.name, role: user.role, email: user.email } });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const token = generateToken({ id: user._id, role: user.role });
  res.json({ token, user: { id: user._id, name: user.name, role: user.role, email: user.email } });
}

export async function me(req, res) {
  res.json(req.user);
}
