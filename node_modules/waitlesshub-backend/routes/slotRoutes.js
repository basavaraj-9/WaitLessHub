import express from 'express';
import { getAvailableSlots, createSlots } from '../controllers/slotController.js';
import { authenticate, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authenticate);

router.get('/:doctorId/:date', getAvailableSlots);
router.post('/', authorize(['admin', 'staff']), createSlots);

export default router;
