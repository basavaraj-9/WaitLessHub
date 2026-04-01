import mongoose from 'mongoose';

const waitTimeHistorySchema = new mongoose.Schema(
  {
    doctor_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    department_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
    day_of_week: { type: Number, required: true }, // 0 (Sun) to 6 (Sat)
    hour: { type: Number, required: true },        // 0 to 23
    actual_wait_minutes: { type: Number, required: true },
    tokens_in_queue: { type: Number, required: true },
    date: { type: Date, required: true }
  },
  { timestamps: true }
);

waitTimeHistorySchema.index({ doctor_id: 1, day_of_week: 1, hour: 1 });

export const WaitTimeHistory = mongoose.model('WaitTimeHistory', waitTimeHistorySchema);
