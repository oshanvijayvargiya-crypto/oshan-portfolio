import { Router } from 'express';
import { Project } from '../models/Project.js';
import { SEED_PROJECTS } from '../data/seedProjects.js';
import { isDbConnected } from '../config/db.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

// In-memory store used only when MongoDB is not configured yet
let memoryProjects = SEED_PROJECTS.map((p, idx) => ({ ...p, _id: `seed-${idx + 1}` }));

export async function ensureSeededProjects() {
  if (!isDbConnected()) return;
  const count = await Project.countDocuments();
  if (count === 0) {
    await Project.insertMany(SEED_PROJECTS);
    console.log(`[DB] Seeded ${SEED_PROJECTS.length} portfolio projects into MongoDB.`);
  }
}

router.get('/', async (_req, res) => {
  try {
    if (isDbConnected()) {
      const projects = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
      return res.json({ source: 'mongodb', projects });
    }
    return res.json({ source: 'seed', projects: memoryProjects });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to load projects.', detail: err.message });
  }
});

router.post('/', requireAdmin, async (req, res) => {
  try {
    const payload = req.body;
    if (!payload?.title || !payload?.liveUrl) {
      return res.status(400).json({ error: 'Title and liveUrl are required.' });
    }

    if (isDbConnected()) {
      const slug =
        payload.slug ||
        payload.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');
      const created = await Project.create({ ...payload, slug });
      return res.status(201).json({ project: created });
    }

    const created = {
      ...payload,
      _id: `local-${Date.now()}`,
      slug: payload.slug || `project-${Date.now()}`,
      order: memoryProjects.length + 1,
    };
    memoryProjects.push(created);
    return res.status(201).json({ project: created });
  } catch (err) {
    return res.status(400).json({ error: 'Could not create project.', detail: err.message });
  }
});

router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    if (isDbConnected()) {
      const updated = await Project.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
      if (!updated) return res.status(404).json({ error: 'Project not found.' });
      return res.json({ project: updated });
    }

    const idx = memoryProjects.findIndex((p) => p._id === id || p.slug === id);
    if (idx === -1) return res.status(404).json({ error: 'Project not found.' });
    memoryProjects[idx] = { ...memoryProjects[idx], ...req.body };
    return res.json({ project: memoryProjects[idx] });
  } catch (err) {
    return res.status(400).json({ error: 'Could not update project.', detail: err.message });
  }
});

router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    if (isDbConnected()) {
      const deleted = await Project.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ error: 'Project not found.' });
      return res.json({ deleted: true });
    }

    const before = memoryProjects.length;
    memoryProjects = memoryProjects.filter((p) => p._id !== id && p.slug !== id);
    if (memoryProjects.length === before) return res.status(404).json({ error: 'Project not found.' });
    return res.json({ deleted: true });
  } catch (err) {
    return res.status(500).json({ error: 'Could not delete project.', detail: err.message });
  }
});

export default router;
