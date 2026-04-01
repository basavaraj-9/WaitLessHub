import { Department } from '../models/Department.js';
import { Doctor } from '../models/Doctor.js';
import { Token } from '../models/Token.js';
import { Appointment } from '../models/Appointment.js';
import { User } from '../models/User.js';

export const createDepartment = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const department = await Department.create({ name, description });
    res.status(201).json(department);
  } catch (err) {
    next(err);
  }
};

export const listDepartments = async (req, res, next) => {
  try {
    const departments = await Department.find().sort({ name: 1 });
    res.json(departments);
  } catch (err) {
    next(err);
  }
};

export const createDoctorFromAdmin = async (req, res, next) => {
  try {
    const { name, specialization, departmentId, working_hours } = req.body;
    const doctor = await Doctor.create({
      name,
      specialization,
      department: departmentId,
      working_hours
    });
    res.status(201).json(doctor);
  } catch (err) {
    next(err);
  }
};

export const getAnalytics = async (req, res, next) => {
  try {
    const [usersCount, doctorsCount, tokensCount, appointmentsCount] = await Promise.all([
      User.countDocuments(),
      Doctor.countDocuments(),
      Token.countDocuments(),
      Appointment.countDocuments()
    ]);

    const waitingTokens = await Token.countDocuments({ status: 'Waiting' });
    const completedTokens = await Token.countDocuments({ status: 'Completed' });

    // Simple peak hours heatmap grouping by hour of Token creation
    const peakHoursData = await Token.aggregate([
      { 
        $group: { 
          _id: { $hour: "$created_at" }, 
          count: { $sum: 1 } 
        } 
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      usersCount,
      doctorsCount,
      tokensCount,
      appointmentsCount,
      waitingTokens,
      completedTokens,
      peakHours: peakHoursData
    });
  } catch (err) {
    next(err);
  }
};

