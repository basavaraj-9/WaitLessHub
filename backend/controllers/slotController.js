import { TimeSlot } from '../models/TimeSlot.js';
import { Doctor } from '../models/Doctor.js';

export const getAvailableSlots = async (req, res, next) => {
  try {
    const { doctorId, date } = req.params;
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const slots = await TimeSlot.find({
      doctor_id: doctorId,
      date: { $gte: startOfDay, $lte: endOfDay },
      is_available: true
    }).sort({ start_time: 1 });

    res.json(slots);
  } catch (err) {
    next(err);
  }
};

export const createSlots = async (req, res, next) => {
  // Typical admin or doctor action
  try {
    const { doctorId, date, slots } = req.body;
    // slots array of { start_time, end_time, max_patients }
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

    const newSlots = await Promise.all(
      slots.map((s) =>
        TimeSlot.create({
          doctor_id: doctorId,
          date: new Date(date),
          start_time: s.start_time,
          end_time: s.end_time,
          max_patients: s.max_patients || 1
        })
      )
    );

    res.status(201).json(newSlots);
  } catch (err) {
    next(err);
  }
};
