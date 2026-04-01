import { Token } from '../models/Token.js';
import { Doctor } from '../models/Doctor.js';
import { estimateWaitingTimeMinutes } from './aiService.js';
import { sendTokenAlert } from './voiceService.js';
import { User } from '../models/User.js';

const priorityOrder = ['Emergency', 'Senior Citizen', 'Appointment', 'Normal'];

export const getCurrentQueueForDoctor = async (doctorId) => {
  const doctor = await Doctor.findById(doctorId);
  if (!doctor) {
    throw new Error('Doctor not found');
  }

  const waitingTokens = await Token.find({
    doctor_id: doctorId,
    status: 'Waiting'
  }).sort({ created_at: 1 });

  // Fallback sort in memory if $function is not allowed
  if (!waitingTokens || waitingTokens.length === 0) {
    return { doctor, queue: [], estimatedWaitingTimeMinutes: 0 };
  }

  const queue = waitingTokens.sort((a, b) => {
    const pa = priorityOrder.indexOf(a.priority);
    const pb = priorityOrder.indexOf(b.priority);
    if (pa === pb) {
      return a.token_number - b.token_number;
    }
    return pa - pb;
  });

  const estimatedWaitingTimeMinutes = await estimateWaitingTimeMinutes({
    doctorId,
    tokensAhead: queue.length,
    averageConsultationTime: doctor.average_consultation_time
  });

  return { doctor, queue, estimatedWaitingTimeMinutes };
};

export const callNextTokenForDoctor = async (doctorId, appInstance) => {
  const { doctor, queue } = await getCurrentQueueForDoctor(doctorId);

  if (!queue.length) {
    throw new Error('No tokens in queue');
  }

  const tokenToCall = queue[0];
  tokenToCall.status = 'Called';
  await tokenToCall.save();

  const remainingQueue = queue.slice(1);

  // Trigger voice alerts for tokens that are now within 3 positions
  const io = appInstance.get('io');

  for (let index = 0; index < remainingQueue.length; index++) {
    const token = remainingQueue[index];
    const positionsAhead = index; // index 0 => next, 1 => 2 away, etc.

    if (positionsAhead <= 3) {
      const patient = await User.findById(token.patient_id);
      if (patient?.phone) {
        await sendTokenAlert({
          phoneNumber: patient.phone,
          tokenNumber: token.token_number,
          doctorName: doctor.name,
          positionsAhead
        });
      }
    }
  }

  io.emit('token_called', { token: tokenToCall });
  io.emit('queue_updated', { doctorId });

  return tokenToCall;
};

export const transferToken = async (tokenId, newDoctorId, appInstance) => {
  const token = await Token.findById(tokenId);
  if (!token) throw new Error('Token not found');
  if (token.status !== 'Waiting' && token.status !== 'Called') {
    throw new Error('Cannot transfer token not in queue');
  }

  const newDoctor = await Doctor.findById(newDoctorId);
  if (!newDoctor) throw new Error('New doctor not found');

  const oldDoctorId = token.doctor_id;
  
  token.transferred_from = oldDoctorId;
  token.doctor_id = newDoctorId;
  token.status = 'Waiting'; // Reset status if it was called
  
  // They join at the back of the queue essentially, or we could keep token_number and sort.
  // Standard practice usually gives them a new token number but keeps their priority.
  // For simplicity, we just change the doctor_id and let the sorting logic handle them.
  await token.save();

  const io = appInstance.get('io');
  io.emit('queue_updated', { doctorId: oldDoctorId });
  io.emit('queue_updated', { doctorId: newDoctorId });

  return token;
};

export const getLoadBalancedDoctor = async (departmentId) => {
  const doctors = await Doctor.find({ department: departmentId, availability_status: 'Available' });
  if (!doctors.length) throw new Error('No available doctors in department');

  let bestDoctor = null;
  let minWaitTime = Infinity;

  for (const doc of doctors) {
    const tokensAhead = await Token.countDocuments({
      doctor_id: doc._id,
      status: 'Waiting'
    });
    
    // Quick load balancing based simply on queue length
    const estimatedWait = await estimateWaitingTimeMinutes({
       doctorId: doc._id,
       tokensAhead, 
       averageConsultationTime: doc.average_consultation_time 
    });

    if (estimatedWait < minWaitTime) {
      minWaitTime = estimatedWait;
      bestDoctor = doc;
    }
  }

  return bestDoctor;
};


