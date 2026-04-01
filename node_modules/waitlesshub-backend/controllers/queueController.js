import { getCurrentQueueForDoctor, callNextTokenForDoctor } from '../services/queueService.js';

export const getCurrentQueue = async (req, res, next) => {
  try {
    const { doctorId } = req.query;
    if (!doctorId) {
      return res.status(400).json({ message: 'doctorId is required' });
    }
    const { doctor, queue, estimatedWaitingTimeMinutes } = await getCurrentQueueForDoctor(doctorId);
    res.json({ doctor, queue, estimatedWaitingTimeMinutes });
  } catch (err) {
    next(err);
  }
};

export const callNextToken = async (req, res, next) => {
  try {
    const { doctorId } = req.body;
    if (!doctorId) {
      return res.status(400).json({ message: 'doctorId is required' });
    }
    const token = await callNextTokenForDoctor(doctorId, req.app);
    res.json(token);
  } catch (err) {
    next(err);
  }
};

