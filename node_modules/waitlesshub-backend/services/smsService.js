import twilio from 'twilio';
import { logger } from '../utils/logger.js';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromPhone = process.env.TWILIO_CALLER_ID;

let client = null;
if (accountSid && authToken) {
  client = twilio(accountSid, authToken);
}

export const sendSms = async (to, message) => {
  if (!client || !fromPhone) {
    logger.info(`Mock sending SMS to ${to}: ${message}`);
    return;
  }

  try {
    const result = await client.messages.create({
      body: message,
      from: fromPhone,
      to,
    });
    logger.info(`SMS sent: ${result.sid}`);
    return result;
  } catch (error) {
    logger.error('Error sending SMS', { error: error.message, to });
  }
};
