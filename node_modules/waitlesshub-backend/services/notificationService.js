import { Notification } from '../models/Notification.js';
import { User } from '../models/User.js';
import { sendEmail } from './emailService.js';
import { sendSms } from './smsService.js';
import { sendTokenAlert as sendVoiceAlert } from './voiceService.js'; // Assuming we re-use existing
import { logger } from '../utils/logger.js';

export const dispatchNotification = async (userId, type, title, message, ioInstance) => {
  try {
    const user = await User.findById(userId);
    if (!user) return;

    // 1. Save in-app notification
    const notification = await Notification.create({
      user_id: userId,
      type,
      title,
      message,
      channel: 'in-app'
    });

    if (ioInstance) {
      ioInstance.emit(`notification_${userId}`, calculation);
    } // Needs improvement, placeholder

    // 2. Check preferences for external channels
    const prefs = user.notificationPreferences || { email: true, sms: true, voice: true };

    if (prefs.email && user.email) {
      await sendEmail({
        to: user.email,
        subject: title,
        html: `<p>${message}</p>`,
        text: message
      });
    }

    if (prefs.sms && user.phone) {
      await sendSms(user.phone, `${title}: ${message}`);
    }

    // Voice is typically only for 'token_alert' right near the end of the queue.
    // If we wanted to trigger it here, we would call sendVoiceAlert, but that requires specific params.
    // In this generic dispatcher, we might skip voice or handle it specially.

  } catch (err) {
    logger.error('Error dispatching notification', { error: err.message, userId, type });
  }
};
