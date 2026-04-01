import { Token } from '../models/Token.js';
import { Appointment } from '../models/Appointment.js';
import { exportToCsv, exportToPdf } from '../services/reportService.js';

export const exportTokensReport = async (req, res, next) => {
  try {
    const { format } = req.query; // 'csv' or 'pdf'
    
    const tokens = await Token.find().populate('doctor_id', 'name').populate('patient_id', 'name email').lean();
    
    const data = tokens.map(t => ({
      TokenNumber: t.token_number,
      Patient: t.patient_id?.name || 'Unknown',
      Doctor: t.doctor_id?.name || 'Unknown',
      Priority: t.priority,
      Status: t.status,
      WaitTimeDec: t.estimated_wait_time_minutes || 0,
    }));

    if (format === 'csv') {
      const csv = exportToCsv(data, ['TokenNumber', 'Patient', 'Doctor', 'Priority', 'Status', 'WaitTimeDec']);
      res.header('Content-Type', 'text/csv');
      res.attachment('tokens_report.csv');
      return res.send(csv);
    } else if (format === 'pdf') {
      return exportToPdf(res, data, 'Tokens Report');
    } else {
      return res.status(400).json({ message: 'Invalid format. Use ?format=csv or ?format=pdf' });
    }
  } catch (err) {
    next(err);
  }
};
