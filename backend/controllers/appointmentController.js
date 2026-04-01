import {
  createAppointmentForPatient,
  listAppointmentsForUser
} from '../services/appointmentService.js';

export const createAppointment = async (req, res, next) => {
  try {
    const { doctorId, appointmentDate, followupDate } = req.body;
    if (!doctorId || !appointmentDate) {
      return res.status(400).json({ message: 'doctorId and appointmentDate are required' });
    }

    const appointment = await createAppointmentForPatient({
      patientId: req.user._id,
      doctorId,
      appointmentDate,
      followupDate
    });

    res.status(201).json(appointment);
  } catch (err) {
    next(err);
  }
};

export const getAppointments = async (req, res, next) => {
  try {
    const appointments = await listAppointmentsForUser({ user: req.user, role: req.user.role });
    res.json(appointments);
  } catch (err) {
    next(err);
  }
};

