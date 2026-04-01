import dotenv from 'dotenv';
import http from 'http';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { Server as SocketIOServer } from 'socket.io';
import mongoose from 'mongoose';
import helmet from 'helmet';

import authRoutes from './routes/authRoutes.js';
import doctorRoutes from './routes/doctorRoutes.js';
import tokenRoutes from './routes/tokenRoutes.js';
import queueRoutes from './routes/queueRoutes.js';
import appointmentRoutes from './routes/appointmentRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import departmentRoutes from './routes/departmentRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import slotRoutes from './routes/slotRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import auditRoutes from './routes/auditRoutes.js';

import { registerQueueSocketHandlers } from './sockets/queueSocket.js';
import { logger } from './utils/logger.js';
import { globalLimiter } from './middleware/rateLimiter.js';
import { initCronJobs } from './services/cronJobs.js';
import { auditLogger } from './middleware/auditMiddleware.js';

dotenv.config();

const app = express();
const server = http.createServer(app);

const io = new SocketIOServer(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
  }
});

// Attach io to app for access in controllers/services
app.set('io', io);

// Security Middleware
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(globalLimiter);

// Logging Middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const elapsed = Date.now() - start;
    logger.info(`${req.method} ${req.originalUrl} ${res.statusCode} ${elapsed}ms`);
  });
  next();
});

// Deep health check
app.get('/api/health', async (req, res) => {
  try {
    const isConnected = mongoose.connection.readyState === 1;
    res.json({ 
      status: 'ok', 
      message: 'WaitLessHub backend is running',
      dbConnected: isConnected
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Health check failed' });
  }
});

// Routes
app.use('/api/auth', auditLogger('Auth'), authRoutes);
app.use('/api/doctors', auditLogger('Doctor'), doctorRoutes);
app.use('/api/tokens', auditLogger('Token'), tokenRoutes);
app.use('/api/queue', auditLogger('Queue'), queueRoutes);
app.use('/api/appointments', auditLogger('Appointment'), appointmentRoutes);
app.use('/api/admin', auditLogger('Admin'), adminRoutes);
app.use('/api/departments', auditLogger('Department'), departmentRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/slots', auditLogger('Slot'), slotRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/payments', auditLogger('Payment'), paymentRoutes);
app.use('/api/audit-logs', auditRoutes);

// Global error handler (basic)
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  logger.error('Unhandled Error', { error: err.stack });
  const status = err.status || 500;
  res.status(status).json({
    message: err.message || 'Internal server error'
  });
});

// Socket.io handlers
io.on('connection', (socket) => {
  registerQueueSocketHandlers(io, socket);
});

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/waitlesshub';

mongoose
  .connect(MONGO_URI, {
    serverSelectionTimeoutMS: 5000
  })
  .then(() => {
    logger.info('MongoDB connected');
    initCronJobs();
    server.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    logger.error('MongoDB connection error', { error: err.message });
    process.exit(1);
  });

export default app;

