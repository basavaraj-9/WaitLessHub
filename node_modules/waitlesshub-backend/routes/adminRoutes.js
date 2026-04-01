import express from 'express';
import { authenticate, authorize } from '../middleware/authMiddleware.js';
import {
  createDepartment,
  createDoctorFromAdmin,
  getAnalytics,
  listDepartments
} from '../controllers/adminController.js';

const router = express.Router();

router.use(authenticate, authorize(['admin']));

router.post('/departments', createDepartment);
router.get('/departments', listDepartments);
router.post('/doctors', createDoctorFromAdmin);
router.get('/analytics', getAnalytics);

export default router;

