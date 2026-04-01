import nodemailer from 'nodemailer';
import { logger } from '../utils/logger.js';

let transporter;

try {
  if (process.env.SMTP_HOST && process.env.SMTP_USER) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT || 587,
      secure: process.env.SMTP_PORT == 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
    logger.info('Nodemailer transporter created');
  } else {
    logger.warn('SMTP credentials not provided. Email functionality is disabled.');
  }
} catch (error) {
  logger.error('Error creating nodemailer transporter', { error: error.message });
}

export const sendEmail = async ({ to, subject, html, text }) => {
  if (!transporter) {
    logger.info(`Mock sending email to ${to}: ${subject}`);
    return;
  }
  
  try {
    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM || '"WaitLessHub" <noreply@waitlesshub.com>',
      to,
      subject,
      text,
      html,
    });
    logger.info(`Email sent: ${info.messageId}`);
  } catch (error) {
    logger.error('Error sending email', { error: error.message, to, subject });
  }
};

export const sendOtpEmail = async (to, otp) => {
  const subject = 'Your WaitLessHub Verification Code';
  const html = `
    <h1>Welcome to WaitLessHub!</h1>
    <p>Your verification code is: <strong>${otp}</strong></p>
    <p>This code will expire in 10 minutes.</p>
  `;
  await sendEmail({ to, subject, html, text: `Your verification code is: ${otp}` });
};

export const sendPasswordResetEmail = async (to, resetUrl) => {
  const subject = 'WaitLessHub Password Reset';
  const html = `
    <h1>Password Reset Request</h1>
    <p>You requested a password reset. Please click the link below to reset your password:</p>
    <a href="${resetUrl}">Reset Password</a>
    <p>If you did not request this, please ignore this email.</p>
    <p>This link will expire in 1 hour.</p>
  `;
  await sendEmail({ to, subject, html, text: `Reset your password here: ${resetUrl}` });
};
