import express from 'express';
import { createPaymentOrder, verifyPayment, refundPayment } from '../controllers/paymentController.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authenticate);

router.post('/create-order', createPaymentOrder);
router.post('/verify', verifyPayment);
router.post('/refund/:paymentRecordId', refundPayment); // maybe limit this to admin/staff?

export default router;
