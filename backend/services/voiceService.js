import twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const callerId = process.env.TWILIO_CALLER_ID;

let client = null;
if (accountSid && authToken) {
  client = twilio(accountSid, authToken);
}

const canSendVoice = () => {
  return !!(client && callerId);
};

const createSayTwiml = (text) => {
  return `<Response><Say voice="alice" language="en-US">${text}</Say></Response>`;
};

export const sendTokenAlert = async ({ phoneNumber, tokenNumber, doctorName, positionsAhead }) => {
  if (!canSendVoice()) {
    console.log('Twilio not configured, skipping token alert');
    return;
  }

  const message = `Hello from WaitLessHub. Your token number ${tokenNumber} with doctor ${doctorName} is now only ${positionsAhead} positions away. Please be ready near the consultation room.`;

  await client.calls.create({
    twiml: createSayTwiml(message),
    to: phoneNumber,
    from: callerId
  });
};

export const sendAppointmentReminder = async ({ phoneNumber, doctorName, appointmentDate }) => {
  if (!canSendVoice()) {
    console.log('Twilio not configured, skipping appointment reminder');
    return;
  }

  const dateStr = new Date(appointmentDate).toLocaleString();
  const message = `Reminder from WaitLessHub. You have an appointment with doctor ${doctorName} on ${dateStr}. Please arrive 10 minutes early.`;

  await client.calls.create({
    twiml: createSayTwiml(message),
    to: phoneNumber,
    from: callerId
  });
};

