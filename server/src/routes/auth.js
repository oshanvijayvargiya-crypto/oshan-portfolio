import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

router.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  const adminEmail = process.env.ADMIN_EMAIL || 'oshan@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'changeme123';

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  if (email.trim().toLowerCase() !== adminEmail.toLowerCase() || password !== adminPassword) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }

  const secret = process.env.JWT_SECRET || 'oshan_portfolio_local_dev_jwt_secret';
  const token = jwt.sign({ email: adminEmail, role: 'admin' }, secret, { expiresIn: '12h' });

  return res.json({ token, user: { email: adminEmail, role: 'admin' } });
});

router.get('/me', requireAdmin, (req, res) => {
  return res.json({ user: req.user });
});

export default router;
