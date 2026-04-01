import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Token } from '../models/Token.js';
import { Appointment } from '../models/Appointment.js';
import { User } from '../models/User.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/waitlesshub';

const createIndexes = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected for indexing');

    console.log('Creating Token indexes...');
    await Token.collection.createIndex({ doctor_id: 1, status: 1 });
    await Token.collection.createIndex({ patient_id: 1, status: 1 });

    console.log('Creating Appointment indexes...');
    await Appointment.collection.createIndex({ doctor_id: 1, appointment_date: 1 });

    console.log('Creating User indexes...');
    await User.collection.createIndex({ email: 1 }, { unique: true });

    console.log('All indexes created successfully');
  } catch (err) {
    console.error('Error creating indexes:', err);
  } finally {
    await mongoose.disconnect();
    console.log('MongoDB disconnected');
  }
};

createIndexes();
