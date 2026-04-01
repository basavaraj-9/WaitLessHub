import mongoose from 'mongoose';

const counterSchema = new mongoose.Schema(
  {
    department_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
    counter_number: { type: Number, required: true },
    assigned_staff_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    is_active: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const Counter = mongoose.model('Counter', counterSchema);
