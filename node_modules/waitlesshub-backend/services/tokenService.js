import { Token } from '../models/Token.js';
import { Doctor } from '../models/Doctor.js';
import { estimateWaitingTimeMinutes } from './aiService.js';
import { generateTokenQrCode } from './qrService.js';
import { sendTokenAlert } from './voiceService.js';
import { User } from '../models/User.js';

const priorityOrder = ['Emergency', 'Senior Citizen', 'Appointment', 'Normal'];

export const getNextTokenNumberForDoctor = async (doctorId) => {
  const lastToken = await Token.find({ doctor_id: doctorId }).sort({ token_number: -1 }).limit(1);
  const lastNumber = lastToken[0]?.token_number || 0;
  return lastNumber + 1;
};

export const generateTokenForPatient = async ({ patientId, doctorId, priority, isStandby = false }, appInstance) => {
  const doctor = await Doctor.findById(doctorId);
  if (!doctor) {
    throw new Error('Doctor not found');
  }

  const tokenNumber = await getNextTokenNumberForDoctor(doctorId);

  const tokensAhead = await Token.countDocuments({
    doctor_id: doctorId,
    status: 'Waiting',
    $or: [
      { priority: priority },
      {
        // higher priority tokens
        priority: { $in: priorityOrder.slice(0, priorityOrder.indexOf(priority)) }
      }
    ]
  });

  const estimatedWait = await estimateWaitingTimeMinutes({
    doctorId,
    tokensAhead,
    averageConsultationTime: doctor.average_consultation_time
  });

  const tokenPayload = {
    doctor_id: doctorId.toString(),
    patient_id: patientId.toString(),
    token_number: tokenNumber
  };

  const qrCodeUrl = await generateTokenQrCode(tokenPayload);

  const token = await Token.create({
    token_number: tokenNumber,
    patient_id: patientId,
    doctor_id: doctorId,
    priority,
    estimated_wait_time_minutes: estimatedWait,
    qr_code_url: qrCodeUrl,
    is_standby: isStandby
  });

  const io = appInstance.get('io');
  io.emit('token_generated', { token });
  io.emit('queue_updated', { doctorId });

  // Optionally send token alert if already near front (edge case)
  if (tokensAhead <= 3 && tokensAhead >= 0) {
    const patient = await User.findById(patientId);
    if (patient?.phone) {
      await sendTokenAlert({
        phoneNumber: patient.phone,
        tokenNumber,
        doctorName: doctor.name,
        positionsAhead: tokensAhead
      });
    }
  }

  return token;
};

export const cancelTokenById = async ({ tokenId }, appInstance) => {
  const token = await Token.findById(tokenId);
  if (!token) {
    throw new Error('Token not found');
  }
  token.status = 'Cancelled';
  await token.save();

  const io = appInstance.get('io');
  io.emit('queue_updated', { doctorId: token.doctor_id });

  return token;
};

export const getTokenStatusForPatient = async ({ patientId }) => {
  const tokens = await Token.find({ patient_id: patientId, status: { $in: ['Waiting', 'Called'] } })
    .populate('doctor_id', 'name specialization')
    .sort({ created_at: -1 });
  return tokens;
};

