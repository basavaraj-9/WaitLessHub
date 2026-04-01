import mongoose from 'mongoose';

const tokenSchema = new mongoose.Schema(
  {
    token_number: { type: Number, required: true },
    patient_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    doctor_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    priority: {
      type: String,
      enum: ['Emergency', 'Senior Citizen', 'Appointment', 'Normal'],
      default: 'Normal'
    },
    status: {
      type: String,
      enum: ['Waiting', 'Called', 'Completed', 'Cancelled', 'No Show'],
      default: 'Waiting'
    },
    is_standby: { type: Boolean, default: false },
    transferred_from: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
    check_in_time: { type: Date },
    called_at: { type: Date },
    completed_at: { type: Date },
    counter_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Counter' },
    qr_code_url: { type: String },
    estimated_wait_time_minutes: { type: Number }
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
  }
);

export const Token = mongoose.model('Token', tokenSchema);

