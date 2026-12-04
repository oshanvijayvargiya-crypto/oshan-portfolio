import { Router } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Message } from '../models/Message.js';
import { isDbConnected } from '../config/db.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fallbackFile = path.resolve(__dirname, '../data/messages-fallback.json');

async function readFallbackMessages() {
  try {
    const raw = await fs.readFile(fallbackFile, 'utf8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function saveFallbackMessage(entry) {
  const existing = await readFallbackMessages();
  existing.unshift(entry);
  await fs.writeFile(fallbackFile, JSON.stringify(existing, null, 2), 'utf8');
  return entry;
}

router.post('/', async (req, res) => {
  try {
    const { name, email, subject, inquiryType, message } = req.body || {};
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    const payload = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject?.trim() || 'Portfolio Inquiry',
      inquiryType: inquiryType || 'Full-Time Role',
      message: message.trim(),
    };

    if (isDbConnected()) {
      const saved = await Message.create(payload);
      return res.status(201).json({
        success: true,
        storage: 'mongodb',
        message: 'Inquiry saved successfully!',
        data: { id: saved._id, createdAt: saved.createdAt },
      });
    }

    const saved = await saveFallbackMessage({
      ...payload,
      _id: `msg-${Date.now()}`,
      status: 'new',
      createdAt: new Date().toISOString(),
    });

    return res.status(201).json({
      success: true,
      storage: 'local-json',
      message: 'Inquiry received and stored locally (connect MongoDB URI for cloud persistence).',
      data: { id: saved._id, createdAt: saved.createdAt },
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to submit contact form.', detail: err.message });
  }
});

router.get('/', requireAdmin, async (_req, res) => {
  try {
    if (isDbConnected()) {
      const messages = await Message.find().sort({ createdAt: -1 }).lean();
      return res.json({ source: 'mongodb', messages });
    }
    const messages = await readFallbackMessages();
    return res.json({ source: 'local-json', messages });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to load messages.', detail: err.message });
  }
});

export default router;
