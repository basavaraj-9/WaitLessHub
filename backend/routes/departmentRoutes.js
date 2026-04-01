import express from 'express';
import { authenticate, authorize } from '../middleware/authMiddleware.js';
import { getDepartments, createDepartment } from '../controllers/departmentController.js';

const router = express.Router();

router.get('/', authenticate, getDepartments);
router.post('/', authenticate, authorize(['admin']), createDepartment);

export default router;
