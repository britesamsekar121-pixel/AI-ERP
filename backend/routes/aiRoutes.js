import { Router } from 'express';
import { generateAdvertisementText } from '../services/aiService.js';

const router = Router();
router.post('/advertisement', async (req, res) => {
  const result = await generateAdvertisementText(req.body);
  res.json(result);
});

export default router;
