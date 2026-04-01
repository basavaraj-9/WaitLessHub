import cron from 'node-cron';
import { Token } from '../models/Token.js';
import { Appointment } from '../models/Appointment.js';
import { sendAppointmentReminder } from './voiceService.js';
import { logger } from '../utils/logger.js';
import { User } from '../models/User.js';

export const initCronJobs = () => {
  logger.info('Initializing cron jobs');

  // Cancel "Called" tokens that have not been "Completed" after 15 minutes (No Show)
  cron.schedule('*/5 * * * *', async () => {
    try {
      const threshold = new Date(Date.now() - 15 * 60 * 1000); // 15 mins ago
      const noShows = await Token.updateMany(
        { status: 'Called', called_at: { $lte: threshold } },
        { status: 'No Show' }
      );
      if (noShows.modifiedCount > 0) {
        logger.info(`Auto-cancelled ${noShows.modifiedCount} "Called" tokens as No Show`);
      }
    } catch (err) {
      logger.error('Error in No Show cron job', { error: err.message });
    }
  });

  // Send appointment reminders 24h before
  cron.schedule('0 * * * *', async () => {
    // runs every hour
    try {
      const tomorrowStart = new Date();
      tomorrowStart.setHours(tomorrowStart.getHours() + 23);
      const tomorrowEnd = new Date();
      tomorrowEnd.setHours(tomorrowEnd.getHours() + 25);

      const appointments = await Appointment.find({
        status: 'Scheduled',
        reminder_sent: false,
        appointment_date: { $gte: tomorrowStart, $lte: tomorrowEnd }
      }).populate('patient_id').populate('doctor_id');

      for (const appt of appointments) {
        const patient = appt.patient_id;
        const doctor = appt.doctor_id;
        // In a full implementation, we checks user preferences and use notification dispatcher
        if (patient && patient.phone) {
           await sendAppointmentReminder({
             phoneNumber: patient.phone,
             doctorName: doctor.name,
             appointmentDate: appt.appointment_date
           });
        }
        appt.reminder_sent = true;
        await appt.save();
      }
      
      if (appointments.length > 0) {
        logger.info(`Sent ${appointments.length} appointment reminders`);
      }
    } catch (err) {
      logger.error('Error in Reminder cron job', { error: err.message });
    }
  });
};
