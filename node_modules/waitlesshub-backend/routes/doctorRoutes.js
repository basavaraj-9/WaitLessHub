import express from 'express';
import { authenticate, authorize } from '../middleware/authMiddleware.js';
import { getDoctors, createDoctor, updateDoctorStatus } from '../controllers/doctorController.js';

const router = express.Router();

router.get('/', authenticate, getDoctors);
router.post('/', authenticate, authorize(['admin']), createDoctor);
router.put('/status', authenticate, authorize(['admin', 'staff']), updateDoctorStatus);

export default router;

