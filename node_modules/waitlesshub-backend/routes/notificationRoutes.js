import express from 'express';
import {
  getMyNotifications,
  markAsRead,
  markAllAsRead,
  updatePreferences
} from '../controllers/notificationController.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authenticate);

router.get('/', getMyNotifications);
router.put('/read-all', markAllAsRead);
router.put('/:id/read', markAsRead);
router.put('/preferences', updatePreferences);

export default router;
