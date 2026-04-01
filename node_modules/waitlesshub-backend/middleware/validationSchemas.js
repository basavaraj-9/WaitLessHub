import Joi from 'joi';

export const registerSchema = Joi.object({
  name: Joi.string().trim().required().messages({
    'string.empty': 'Name processing error: Name cannot be empty.',
    'any.required': 'Name processing error: Name is required.',
  }),
  email: Joi.string().email().lowercase().trim().required().messages({
    'string.empty': 'Email processing error: Email cannot be empty.',
    'string.email': 'Email processing error: Valid email is required.',
    'any.required': 'Email processing error: Email is required.',
  }),
  password: Joi.string().min(6).required().messages({
    'string.empty': 'Password processing error: Password cannot be empty.',
    'string.min': 'Password processing error: Password must be at least 6 characters long.',
    'any.required': 'Password processing error: Password is required.',
  }),
  role: Joi.string().valid('user', 'staff', 'admin').optional(),
  phone: Joi.string().required()
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

export const forgotPasswordSchema = Joi.object({
  email: Joi.string().email().required()
});

export const resetPasswordSchema = Joi.object({
  token: Joi.string().required(),
  newPassword: Joi.string().min(6).required()
});
