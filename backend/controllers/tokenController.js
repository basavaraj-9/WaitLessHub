import { generateTokenForPatient, cancelTokenById, getTokenStatusForPatient } from '../services/tokenService.js';

export const generateToken = async (req, res, next) => {
  try {
    const { doctorId, priority } = req.body;
    const token = await generateTokenForPatient(
      {
        patientId: req.user._id,
        doctorId,
        priority: priority || 'Normal'
      },
      req.app
    );
    res.status(201).json(token);
  } catch (err) {
    next(err);
  }
};

export const cancelToken = async (req, res, next) => {
  try {
    const tokenId = req.params.id;
    const token = await cancelTokenById({ tokenId }, req.app);
    res.json(token);
  } catch (err) {
    next(err);
  }
};

export const getTokenStatus = async (req, res, next) => {
  try {
    const tokens = await getTokenStatusForPatient({ patientId: req.user._id });
    res.json(tokens);
  } catch (err) {
    next(err);
  }
};

