import Razorpay from 'razorpay';
import crypto from 'crypto';
import { logger } from '../utils/logger.js';
import { Payment } from '../models/Payment.js';

let razorpayInstance = null;
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  razorpayInstance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  });
}

export const createOrder = async (amount, currency = 'INR', patientId) => {
  if (!razorpayInstance) {
    logger.warn('Mocking payment order creation - Razorpay keys missing');
    return { id: `mock_order_${Date.now()}`, amount, currency };
  }

  const options = {
    amount: amount * 100, // Razorpay takes amount in smallest currency unit (paise)
    currency,
    receipt: `receipt_${patientId}_${Date.now()}`
  };

  try {
    const order = await razorpayInstance.orders.create(options);
    return order;
  } catch (err) {
    logger.error('Razorpay Error', { error: err.message });
    throw new Error('Failed to create payment order');
  }
};

export const verifyPaymentSignature = (orderId, paymentId, signature) => {
  if (!process.env.RAZORPAY_KEY_SECRET) return true; // mock mode
  
  const text = `${orderId}|${paymentId}`;
  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(text)
    .digest('hex');
    
  return expectedSignature === signature;
};

export const processRefund = async (paymentId, amount) => {
  if (!razorpayInstance) {
    logger.warn('Mocking refund - Razorpay keys missing');
    return { id: `mock_refund_${Date.now()}` };
  }
  
  try {
    const refund = await razorpayInstance.payments.refund(paymentId, {
       amount: amount * 100 
    });
    return refund;
  } catch (err) {
    logger.error('Refund Error', { error: err.message });
    throw new Error('Failed to process refund');
  }
};
