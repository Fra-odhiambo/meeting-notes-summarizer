// This file defines the API endpoints related to summaries.
// "Routes" are the URLs your frontend can call, and what happens when it does.

import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../db/database.js';
import { generateSummary } from '../services/geminiService.js';

const router = Router();

// POST /api/summaries/generate
// Takes raw notes text, asks Claude to summarize it, and returns the result
// WITHOUT saving it — the user gets to review it first and decide to save.
router.post('/generate', async (req, res) => {
  try {
    const { notesText } = req.body;

    if (!notesText || !notesText.trim()) {
      return res.status(400).json({ error: 'notesText is required' });
    }

    const result = await generateSummary(notesText);
    res.json(result);
  } catch (err) {
    console.error('Error generating summary:', err);
    res.status(500).json({ error: 'Failed to generate summary. ' + err.message });
  }
});

// GET /api/summaries
// Returns every saved summary, most recent first.
router.get('/', async (req, res) => {
  await db.read();
  const sorted = [...db.data.summaries].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  res.json(sorted);
});

// GET /api/summaries/:id
// Returns a single saved summary by id.
router.get('/:id', async (req, res) => {
  await db.read();
  const found = db.data.summaries.find((s) => s.id === req.params.id);
  if (!found) return res.status(404).json({ error: 'Summary not found' });
  res.json(found);
});

// POST /api/summaries
// Saves a new summary record (title, original notes, summary, action items, decisions).
router.post('/', async (req, res) => {
  const { title, notesText, summary, actionItems, decisions } = req.body;

  if (!title || !summary) {
    return res.status(400).json({ error: 'title and summary are required' });
  }

  const newSummary = {
    id: uuidv4(),
    title,
    notesText: notesText || '',
    summary,
    actionItems: actionItems || [],
    decisions: decisions || [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  await db.read();
  db.data.summaries.push(newSummary);
  await db.write();

  res.status(201).json(newSummary);
});

// PUT /api/summaries/:id
// Updates an existing summary (used when the user edits it).
router.put('/:id', async (req, res) => {
  await db.read();
  const index = db.data.summaries.findIndex((s) => s.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Summary not found' });

  const { title, notesText, summary, actionItems, decisions } = req.body;
  const existing = db.data.summaries[index];

  db.data.summaries[index] = {
    ...existing,
    title: title ?? existing.title,
    notesText: notesText ?? existing.notesText,
    summary: summary ?? existing.summary,
    actionItems: actionItems ?? existing.actionItems,
    decisions: decisions ?? existing.decisions,
    updatedAt: new Date().toISOString(),
  };

  await db.write();
  res.json(db.data.summaries[index]);
});

// DELETE /api/summaries/:id
router.delete('/:id', async (req, res) => {
  await db.read();
  const index = db.data.summaries.findIndex((s) => s.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Summary not found' });

  db.data.summaries.splice(index, 1);
  await db.write();

  res.status(204).send();
});

export default router;
