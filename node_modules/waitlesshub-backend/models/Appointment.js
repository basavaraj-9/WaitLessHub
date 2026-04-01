import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
  {
    patient_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    doctor_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    appointment_date: { type: Date, required: true },
    slot_id: { type: mongoose.Schema.Types.ObjectId, ref: 'TimeSlot' },
    followup_date: { type: Date },
    recurrence: {
      type: String,
      enum: ['none', 'weekly', 'monthly'],
      default: 'none'
    },
    recurrence_end_date: { type: Date },
    reminder_sent: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ['Scheduled', 'Completed', 'Cancelled', 'No Show'],
      default: 'Scheduled'
    }
  },
  { timestamps: true }
);

export const Appointment = mongoose.model('Appointment', appointmentSchema);

