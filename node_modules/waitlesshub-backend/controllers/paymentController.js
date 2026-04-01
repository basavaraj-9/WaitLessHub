import { Payment } from '../models/Payment.js';
import { createOrder, verifyPaymentSignature, processRefund } from '../services/paymentService.js';

export const createPaymentOrder = async (req, res, next) => {
  try {
    const { amount, appointmentId } = req.body;
    const order = await createOrder(amount, 'INR', req.user._id);

    const paymentRecord = await Payment.create({
      patient_id: req.user._id,
      appointment_id: appointmentId,
      amount,
      razorpay_order_id: order.id,
      status: 'created'
    });

    res.json({ order, paymentId: paymentRecord._id });
  } catch (err) {
    next(err);
  }
};

export const verifyPayment = async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, paymentRecordId } = req.body;

    const isValid = verifyPaymentSignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);
    if (!isValid) {
      return res.status(400).json({ message: 'Invalid payment signature' });
    }

    const payment = await Payment.findById(paymentRecordId);
    if (!payment) return res.status(404).json({ message: 'Payment record not found' });

    payment.razorpay_payment_id = razorpay_payment_id;
    payment.status = 'captured';
    await payment.save();

    res.json({ message: 'Payment successful', payment });
  } catch (err) {
    next(err);
  }
};

export const refundPayment = async (req, res, next) => {
  try {
    const { paymentRecordId } = req.params;
    const payment = await Payment.findById(paymentRecordId);
    if (!payment) return res.status(404).json({ message: 'Payment record not found' });
    if (payment.status !== 'captured') return res.status(400).json({ message: 'Cannot refund uncaptured payment' });

    const refund = await processRefund(payment.razorpay_payment_id, payment.amount);
    
    payment.status = 'refunded';
    payment.refund_id = refund.id;
    await payment.save();

    res.json({ message: 'Refund processed', payment });
  } catch (err) {
    next(err);
  }
};
