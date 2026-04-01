import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { 
      type: String, 
      enum: ['token_alert', 'appointment', 'system'], 
      required: true 
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
    channel: { 
      type: String, 
      enum: ['email', 'sms', 'voice', 'in-app'],
      default: 'in-app'
    }
  },
  { timestamps: true }
);

export const Notification = mongoose.model('Notification', notificationSchema);
