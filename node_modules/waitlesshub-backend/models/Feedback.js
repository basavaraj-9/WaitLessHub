import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema(
  {
    patient_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    message: { type: String }
  },
  { timestamps: true }
);

export const Feedback = mongoose.model('Feedback', feedbackSchema);

