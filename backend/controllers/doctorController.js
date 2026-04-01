import { Doctor } from '../models/Doctor.js';
import { Department } from '../models/Department.js';

export const getDoctors = async (req, res, next) => {
  try {
    const { departmentId } = req.query;
    const filter = {};
    if (departmentId) {
      filter.department = departmentId;
    }
    const doctors = await Doctor.find(filter).populate('department', 'name');
    res.json(doctors);
  } catch (err) {
    next(err);
  }
};

export const createDoctor = async (req, res, next) => {
  try {
    const { name, specialization, departmentId, working_hours } = req.body;

    const department = await Department.findById(departmentId);
    if (!department) {
      return res.status(400).json({ message: 'Invalid department' });
    }

    const doctor = await Doctor.create({
      name,
      specialization,
      department: departmentId,
      working_hours
    });

    const io = req.app.get('io');
    io.emit('doctor_status_updated', { doctorId: doctor._id, status: doctor.availability_status });

    res.status(201).json(doctor);
  } catch (err) {
    next(err);
  }
};

export const updateDoctorStatus = async (req, res, next) => {
  try {
    const { doctorId, availability_status } = req.body;
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }
    doctor.availability_status = availability_status;
    await doctor.save();

    const io = req.app.get('io');
    io.emit('doctor_status_updated', { doctorId: doctor._id, status: doctor.availability_status });

    res.json(doctor);
  } catch (err) {
    next(err);
  }
};

