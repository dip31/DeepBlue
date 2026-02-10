/**
 * nomineeAlert.js
 * Utility to send nominee/trusted-contact alerts via SMS.
 * Uses Twilio SMS service for real SMS delivery.
 */

const { sendNomineeAlert: sendSMS } = require('../services/smsService');

const sendNomineeAlert = async ({ nomineePhone, nomineeName, userName }) => {
  try {
    const result = await sendSMS(nomineePhone, userName);
    return { status: result.success ? 'SENT' : 'FAILED', ...result };
  } catch (error) {
    console.error('Nominee alert error:', error);
    return { status: 'FAILED', error: error.message };
  }
};

module.exports = { sendNomineeAlert };
