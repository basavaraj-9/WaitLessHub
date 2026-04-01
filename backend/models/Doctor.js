import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    specialization: { type: String, required: true, trim: true },
    department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
    availability_status: {
      type: String,
      enum: ['Available', 'Busy', 'On break', 'Not available'],
      default: 'Available'
    },
    working_hours: {
      start: { type: String },
      end: { type: String }
    },
    queueLimitPerHour: {
      type: Number,
      default: 0
    },
    average_consultation_time: {
      type: Number,
      default: () =>
        Number(process.env.DEFAULT_AVG_CONSULTATION_MINUTES || 15)
    }
  },
  { timestamps: true }
);

export const Doctor = mongoose.model('Doctor', doctorSchema);

