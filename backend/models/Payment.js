import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
  {
    patient_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    appointment_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
    amount: { type: Number, required: true }, // Amount in INR/cents
    currency: { type: String, default: 'INR' },
    status: { 
      type: String, 
      enum: ['created', 'authorized', 'captured', 'refunded', 'failed'],
      default: 'created'
    },
    razorpay_order_id: { type: String, required: true },
    razorpay_payment_id: { type: String },
    refund_id: { type: String }
  },
  { timestamps: true }
);

export const Payment = mongoose.model('Payment', paymentSchema);
