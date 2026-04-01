import mongoose from 'mongoose';

const timeSlotSchema = new mongoose.Schema(
  {
    doctor_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    date: { type: Date, required: true },
    start_time: { type: String, required: true }, // Format HH:mm
    end_time: { type: String, required: true },   // Format HH:mm
    max_patients: { type: Number, default: 1 },
    booked_count: { type: Number, default: 0 },
    is_available: { type: Boolean, default: true }
  },
  { timestamps: true }
);

// Compound index to quickly query doctor slots by date
timeSlotSchema.index({ doctor_id: 1, date: 1 });

export const TimeSlot = mongoose.model('TimeSlot', timeSlotSchema);
