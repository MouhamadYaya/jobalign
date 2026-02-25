import express from 'express';
import { authenticateToken, AuthRequest } from '../middleware/auth.js';
import { buildVoiceProfile } from '../services/gemini.js';
import db from '../db/index.js';

const router = express.Router();

router.post('/', authenticateToken, async (req: AuthRequest, res) => {
  const { samples } = req.body; // Array of strings

  try {
    const profile = await buildVoiceProfile(samples);

    const stmt = db.prepare('INSERT INTO voice_profiles (user_id, sample_texts, style_params) VALUES (?, ?, ?)');
    const info = stmt.run(req.user!.id, JSON.stringify(samples), JSON.stringify(profile));

    res.json({ id: info.lastInsertRowid, profile });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to build voice profile' });
  }
});

router.get('/', authenticateToken, (req: AuthRequest, res) => {
  const stmt = db.prepare('SELECT * FROM voice_profiles WHERE user_id = ? ORDER BY created_at DESC LIMIT 1');
  const profile = stmt.get(req.user!.id) as any;

  if (profile) {
    profile.style_params = JSON.parse(profile.style_params);
    profile.sample_texts = JSON.parse(profile.sample_texts);
  }

  res.json(profile || null);
});

export default router;
