import express from 'express';
import {
  register,
  login,
  getProfile,
  verifyOtp,
  refreshToken,
  forgotPassword,
  resetPassword
} from '../controllers/authController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema
} from '../middleware/validationSchemas.js';
import { authLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

import { getPatientHistory } from '../controllers/patientHistoryController.js';

router.post('/register', authLimiter, validate(registerSchema), register);
router.post('/login', authLimiter, validate(loginSchema), login);
router.post('/verify-otp', authLimiter, verifyOtp);
router.post('/refresh', refreshToken);
router.post('/forgot-password', authLimiter, validate(forgotPasswordSchema), forgotPassword);
router.post('/reset-password', authLimiter, validate(resetPasswordSchema), resetPassword);
router.get('/me', authenticate, getProfile);
router.get('/user/:id/history', authenticate, getPatientHistory);

export default router;

