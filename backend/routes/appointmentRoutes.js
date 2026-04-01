import express from 'express';
import { authenticate } from '../middleware/authMiddleware.js';
import { createAppointment, getAppointments } from '../controllers/appointmentController.js';

const router = express.Router();

router.post('/', authenticate, createAppointment);
router.get('/', authenticate, getAppointments);

export default router;

