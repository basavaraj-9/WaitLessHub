import express from 'express';
import { authenticate } from '../middleware/authMiddleware.js';
import { generateToken, cancelToken, getTokenStatus } from '../controllers/tokenController.js';

const router = express.Router();

router.post('/generate', authenticate, generateToken);
router.delete('/:id', authenticate, cancelToken);
router.get('/status', authenticate, getTokenStatus);

export default router;

