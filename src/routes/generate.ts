import express from 'express';
import { authenticateToken, AuthRequest } from '../middleware/auth.js';
import { generateContent } from '../services/gemini.js';
import db from '../db/index.js';

const router = express.Router();

router.post('/', authenticateToken, async (req: AuthRequest, res) => {
  const { jobDescription, type, cvId, voiceProfileId } = req.body;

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

    // Get Voice Profile
    let voiceStmt;
    let voice;
    if (voiceProfileId) {
      voiceStmt = db.prepare('SELECT * FROM voice_profiles WHERE id = ? AND user_id = ?');
      voice = voiceStmt.get(voiceProfileId, req.user!.id) as any;
    } else {
      voiceStmt = db.prepare('SELECT * FROM voice_profiles WHERE user_id = ? ORDER BY created_at DESC LIMIT 1');
      voice = voiceStmt.get(req.user!.id) as any;
    }
    
    // Default voice if none found
    const voiceData = voice ? JSON.parse(voice.style_params) : { tone: "Professional", description: "Standard professional tone" };

    const cvData = JSON.parse(cv.structured_data);
    const result = await generateContent(cvData, jobDescription, voiceData, type);

    // Save generated content (optional, but good for history)
    // We need job_analysis_id if we want to link it, but for now let's just save it.
    // The schema has job_analysis_id as nullable.
    const insertStmt = db.prepare('INSERT INTO generated_contents (user_id, type, content) VALUES (?, ?, ?)');
    insertStmt.run(req.user!.id, type, result.content); // result.content is the string

    res.json({ content: result.content });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Generation failed' });
  }
});

export default router;
