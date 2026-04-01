import { WaitTimeHistory } from '../models/WaitTimeHistory.js';
import { Token } from '../models/Token.js';

export const estimateWaitingTimeMinutes = async ({
  doctorId,
  tokensAhead,
  averageConsultationTime
}) => {
  const avg = Number(averageConsultationTime || process.env.DEFAULT_AVG_CONSULTATION_MINUTES || 15);
  const ahead = Number(tokensAhead || 0);

  if (doctorId) {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();

    const historicalData = await WaitTimeHistory.aggregate([
      { $match: { doctor_id: doctorId, day_of_week: day, hour: hour } },
      { $group: { _id: null, avgWait: { $avg: '$actual_wait_minutes' }, avgQueue: { $avg: '$tokens_in_queue' } } }
    ]);

    if (historicalData.length > 0 && historicalData[0].avgWait) {
       // A simplistic blend of historical wait time + current calculation
       const baseHistorical = historicalData[0].avgWait / (historicalData[0].avgQueue || 1);
       return Math.round((baseHistorical * 0.5 + avg * 0.5) * ahead);
    }
  }

  return ahead * avg;
};

export const predictNoShowScore = async (patientId) => {
  if (!patientId) return 0;
  
  const [totalTokens, noShowTokens] = await Promise.all([
    Token.countDocuments({ patient_id: patientId }),
    Token.countDocuments({ patient_id: patientId, status: 'No Show' })
  ]);

  if (totalTokens === 0) return 0;
  
  // Score from 0 to 1
  return noShowTokens / totalTokens;
};

