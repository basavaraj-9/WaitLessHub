import { Token } from '../models/Token.js';
import { Appointment } from '../models/Appointment.js';
import { Feedback } from '../models/Feedback.js';

export const getPatientHistory = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Ensure current user is admin/staff or themselves
    if (req.user.role === 'user' && req.user._id.toString() !== id) {
       return res.status(403).json({ message: 'Forbidden' });
    }

    const [tokens, appointments, feedback] = await Promise.all([
      Token.find({ patient_id: id }).populate('doctor_id', 'name').sort({ created_at: -1 }),
      Appointment.find({ patient_id: id }).populate('doctor_id', 'name').sort({ appointment_date: -1 }),
      Feedback.find({ patient_id: id }).sort({ createdAt: -1 })
    ]);

    res.json({
      patientId: id,
      tokens,
      appointments,
      feedback
    });
  } catch (err) {
    next(err);
  }
};
