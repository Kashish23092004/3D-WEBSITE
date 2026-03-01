import { Router } from 'express';
import { createAttempt, getAttempts } from '../controllers/testController.js';

const router = Router();
router.get('/attempts', getAttempts);
router.post('/attempts', createAttempt);

export default router;
