import express from 'express';
import { authenticate, authorize } from '../middleware/authMiddleware.js';
import { getCurrentQueue, callNextToken } from '../controllers/queueController.js';

const router = express.Router();

router.get('/current', authenticate, getCurrentQueue);
router.post('/next', authenticate, authorize(['staff', 'admin']), callNextToken);

export default router;

