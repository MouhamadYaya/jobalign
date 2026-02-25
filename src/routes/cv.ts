import express from 'express';
import multer from 'multer';
import { authenticateToken, AuthRequest } from '../middleware/auth.js';
import { extractTextFromPDF } from '../services/parser.js';
import { parseCV } from '../services/gemini.js';
import db from '../db/index.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/upload', authenticateToken, upload.single('cv'), async (req: AuthRequest, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  try {
    const text = await extractTextFromPDF(req.file.buffer);
    const structuredData = await parseCV(text);

    const stmt = db.prepare('INSERT INTO user_cvs (user_id, raw_text, structured_data) VALUES (?, ?, ?)');
    const info = stmt.run(req.user!.id, text, JSON.stringify(structuredData));

    res.json({ id: info.lastInsertRowid, structuredData });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to process CV' });
  }
});

router.get('/', authenticateToken, (req: AuthRequest, res) => {
  const stmt = db.prepare('SELECT * FROM user_cvs WHERE user_id = ? ORDER BY created_at DESC LIMIT 1');
  const cv = stmt.get(req.user!.id) as any;
  
  if (cv) {
    cv.structured_data = JSON.parse(cv.structured_data);
  }
  
  res.json(cv || null);
});

router.put('/:id', authenticateToken, (req: AuthRequest, res) => {
  const { structuredData } = req.body;
  const stmt = db.prepare('UPDATE user_cvs SET structured_data = ? WHERE id = ? AND user_id = ?');
  stmt.run(JSON.stringify(structuredData), req.params.id, req.user!.id);
  res.json({ success: true });
});

export default router;
