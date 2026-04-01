import { Appointment } from '../models/Appointment.js';
import { Doctor } from '../models/Doctor.js';
import { User } from '../models/User.js';
import { sendAppointmentReminder } from './voiceService.js';

export const createAppointmentForPatient = async ({
  patientId,
  doctorId,
  appointmentDate,
  followupDate
}) => {
  const appointment = await Appointment.create({
    patient_id: patientId,
    doctor_id: doctorId,
    appointment_date: appointmentDate,
    followup_date: followupDate
  });

  // Send reminder call one day before appointment - in real system, schedule via cron/job queue.
  // Here we just log the intent; scheduling is left to infrastructure.
  console.log('Appointment created. Configure a scheduler to send reminder one day before:', {
    appointmentId: appointment._id
  });

  return appointment;
};

export const listAppointmentsForUser = async ({ user, role }) => {
  const query = {};
  if (role === 'user') {
    query.patient_id = user._id;
  }

  const appointments = await Appointment.find(query)
    .populate('doctor_id', 'name specialization')
    .populate('patient_id', 'name');

  return appointments;
};

export const sendReminderForAppointment = async (appointmentId) => {
  const appointment = await Appointment.findById(appointmentId)
    .populate('doctor_id')
    .populate('patient_id');

  if (!appointment) return;

  const doctor = appointment.doctor_id;
  const patient = appointment.patient_id;

  if (!patient?.phone) return;

  await sendAppointmentReminder({
    phoneNumber: patient.phone,
    doctorName: doctor.name,
    appointmentDate: appointment.appointment_date
  });
};

