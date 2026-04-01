import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Department } from '../models/Department.js';
import { Doctor } from '../models/Doctor.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/waitlesshub';

const departmentsData = [
  {
    name: 'Cardiology',
    description: 'Heart and cardiovascular care.'
  },
  {
    name: 'Neurology',
    description: 'Brain and nervous system care.'
  },
  {
    name: 'Orthopedics',
    description: 'Bone and joint care.'
  },
  {
    name: 'Dermatology',
    description: 'Skin and hair care.'
  },
  {
    name: 'Pediatrics',
    description: 'Child and infant care.'
  },
  {
    name: 'ENT',
    description: 'Ear, Nose, and Throat care.'
  },
  {
    name: 'Oncology',
    description: 'Cancer treatment.'
  },
  {
    name: 'Psychiatry',
    description: 'Mental health care.'
  },
  {
    name: 'General Medicine',
    description: 'Primary care and general health consultations.'
  }
];

const doctorsData = [
  {
    name: 'Dr. Ramesh Sharma',
    specialization: 'Heart Specialist',
    departmentName: 'Cardiology',
    working_hours: { start: '09:00', end: '17:00' },
    queueLimitPerHour: 5
  },
  {
    name: 'Dr. Priya Patel',
    specialization: 'Brain Specialist',
    departmentName: 'Neurology',
    working_hours: { start: '10:00', end: '18:00' },
    queueLimitPerHour: 4
  },
  {
    name: 'Dr. Vikram Singh',
    specialization: 'Bone Specialist',
    departmentName: 'Orthopedics',
    working_hours: { start: '08:30', end: '15:30' },
    queueLimitPerHour: 6
  },
  {
    name: 'Dr. Ananya Desai',
    specialization: 'Skin Specialist',
    departmentName: 'Dermatology',
    working_hours: { start: '09:30', end: '16:30' },
    queueLimitPerHour: 5
  },
  {
    name: 'Dr. Rajesh Kumar',
    specialization: 'Child Specialist',
    departmentName: 'Pediatrics',
    working_hours: { start: '08:00', end: '14:00' },
    queueLimitPerHour: 6
  },
  {
    name: 'Dr. Meera Reddy',
    specialization: 'Child Specialist (Neonatal)',
    departmentName: 'Pediatrics',
    working_hours: { start: '10:00', end: '18:00' },
    queueLimitPerHour: 4
  },
  {
    name: 'Dr. Sanjay Gupta',
    specialization: 'ENT Specialist',
    departmentName: 'ENT',
    working_hours: { start: '09:00', end: '16:00' },
    queueLimitPerHour: 7
  },
  {
    name: 'Dr. Neha Verma',
    specialization: 'Oncologist',
    departmentName: 'Oncology',
    working_hours: { start: '10:00', end: '17:00' },
    queueLimitPerHour: 3
  },
  {
    name: 'Dr. Amit Joshi',
    specialization: 'Psychiatrist',
    departmentName: 'Psychiatry',
    working_hours: { start: '09:00', end: '17:00' },
    queueLimitPerHour: 3
  },
  {
    name: 'Dr. Arjun Mehta',
    specialization: 'General Physician',
    departmentName: 'General Medicine',
    working_hours: { start: '08:00', end: '20:00' },
    queueLimitPerHour: 8
  }
];

const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('Connected to MongoDB');

    // Wipe existing data to ensure clean seed
    await Department.deleteMany({});
    await Doctor.deleteMany({});

    const createdDepts = await Department.insertMany(departmentsData);
    console.log(`Inserted ${createdDepts.length} departments`);

    const departments = await Department.find();
    const doctorsToInsert = doctorsData
      .map((doc) => {
        const dept = departments.find((d) => d.name === doc.departmentName);
        if (!dept) return null;
        return {
          name: doc.name,
          specialization: doc.specialization,
          department: dept._id,
          working_hours: doc.working_hours,
          queueLimitPerHour: doc.queueLimitPerHour
        };
      })
      .filter(Boolean);

    const createdDocs = await Doctor.insertMany(doctorsToInsert);
    console.log(`Inserted ${createdDocs.length} doctors`);

    await mongoose.disconnect();
    console.log('Seeding completed');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed', err);
    process.exit(1);
  }
};

seed();

