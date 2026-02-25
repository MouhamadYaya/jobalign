import express from 'express';
import { authenticateToken, AuthRequest } from '../middleware/auth.js';
import { analyzeJobFit } from '../services/gemini.js';
import db from '../db/index.js';

const router = express.Router();

router.post('/', authenticateToken, async (req: AuthRequest, res) => {
  const { jobDescription, cvId } = req.body;

  try {
    // Get CV
    let cvStmt;
    let cv;
    
    if (cvId) {
      cvStmt = db.prepare('SELECT * FROM user_cvs WHERE id = ? AND user_id = ?');
      cv = cvStmt.get(cvId, req.user!.id) as any;
    } else {
      cvStmt = db.prepare('SELECT * FROM user_cvs WHERE user_id = ? ORDER BY created_at DESC LIMIT 1');
      cv = cvStmt.get(req.user!.id) as any;
    }

    if (!cv) return res.status(404).json({ error: 'CV not found' });

    const cvData = JSON.parse(cv.structured_data);
    const analysis = await analyzeJobFit(cvData, jobDescription);

    const insertStmt = db.prepare('INSERT INTO job_analyses (user_id, job_description, score, recommendations) VALUES (?, ?, ?, ?)');
    const info = insertStmt.run(req.user!.id, jobDescription, analysis.score, JSON.stringify(analysis.recommendations));

    res.json({ id: info.lastInsertRowid, ...analysis });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Analysis failed' });
  }
});

export default router;
