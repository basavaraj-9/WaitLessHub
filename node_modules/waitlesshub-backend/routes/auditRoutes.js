import express from 'express';
import { AuditLog } from '../models/AuditLog.js';
import { authenticate, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authenticate);
router.use(authorize('admin'));

router.get('/', async (req, res, next) => {
  try {
    const { resource, userId, limit = 50, skip = 0 } = req.query;
    const query = {};
    if (resource) query.resource = resource;
    if (userId) query.user_id = userId;

    const logs = await AuditLog.find(query)
      .sort({ createdAt: -1 })
      .skip(Number(skip))
      .limit(Number(limit))
      .populate('user_id', 'name email');
      
    res.json(logs);
  } catch (err) {
    next(err);
  }
});

export default router;
