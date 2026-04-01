import express from 'express';
import { exportTokensReport } from '../controllers/reportController.js';
import { authenticate, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authenticate);
router.use(authorize('admin'));

router.get('/export', exportTokensReport);

export default router;
