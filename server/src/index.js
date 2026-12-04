import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { connectDB, isDbConnected } from './config/db.js';
import projectsRouter, { ensureSeededProjects } from './routes/projects.js';
import contactRouter from './routes/contact.js';
import authRouter from './routes/auth.js';
import assistantRouter from './routes/assistant.js';

const app = express();
const PORT = process.env.PORT || 5000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',') : true,
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'oshan-portfolio-api',
    database: isDbConnected() ? 'mongodb-connected' : 'local-seeded-fallback',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/projects', projectsRouter);
app.use('/api/contact', contactRouter);
app.use('/api/auth', authRouter);
app.use('/api/assistant', assistantRouter);

// Serve built React frontend in production if available
const clientDist = path.resolve(__dirname, '../../client/dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

async function start() {
  await connectDB();
  await ensureSeededProjects();
  app.listen(PORT, () => {
    console.log(`[API] Portfolio MERN server listening on http://localhost:${PORT}`);
  });
}

start();
