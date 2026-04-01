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
  }
];

const doctorsData = [
  {
    name: 'Dr. John Smith',
    specialization: 'Heart Specialist',
    departmentName: 'Cardiology',
    working_hours: { start: '09:00', end: '17:00' },
    queueLimitPerHour: 5
  },
  {
    name: 'Dr. Sarah Johnson',
    specialization: 'Brain Specialist',
    departmentName: 'Neurology',
    working_hours: { start: '10:00', end: '18:00' },
    queueLimitPerHour: 4
  },
  {
    name: 'Dr. Michael Lee',
    specialization: 'Bone Specialist',
    departmentName: 'Orthopedics',
    working_hours: { start: '08:30', end: '15:30' },
    queueLimitPerHour: 6
  },
  {
    name: 'Dr. Emily Brown',
    specialization: 'Skin Specialist',
    departmentName: 'Dermatology',
    working_hours: { start: '09:30', end: '16:30' },
    queueLimitPerHour: 5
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

