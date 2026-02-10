/**
 * SMS Service using Twilio
 * 
 * Sends real SMS for:
 * - HIGH-risk transaction alerts to nominee
 * 
 * Configuration via environment variables:
 * - TWILIO_ACCOUNT_SID
 * - TWILIO_AUTH_TOKEN
 * - TWILIO_PHONE_NUMBER
 * - SMS_ENABLED (true/false)
 */

require('dotenv').config();

let twilioClient = null;
const SMS_ENABLED = process.env.SMS_ENABLED === 'true';

// Initialize Twilio client
if (SMS_ENABLED) {
    try {
        const twilio = require('twilio');
        const accountSid = process.env.TWILIO_ACCOUNT_SID;
        const authToken = process.env.TWILIO_AUTH_TOKEN;

        if (accountSid && authToken) {
            twilioClient = twilio(accountSid, authToken);
            console.log('✅ Twilio SMS service initialized');
        } else {
            console.warn('⚠️ Twilio credentials missing. SMS will be logged only.');
        }
    } catch (error) {
        console.error('❌ Failed to initialize Twilio:', error.message);
        console.warn('SMS will be logged to console only.');
    }
} else {
    console.log('ℹ️ SMS_ENABLED=false. SMS will be logged only.');
}

/**
 * Send SMS via Twilio
 * @param {string} to - Recipient phone number (E.164 format recommended)
 * @param {string} message - SMS message content
 * @returns {Promise<object>} - { success: boolean, messageId?: string, error?: string }
 */
async function sendSMS(to, message) {
    // Fallback: Log to console if SMS is disabled or Twilio not configured
    if (!SMS_ENABLED || !twilioClient) {
        console.log(`📱 SMS (to=${to}): ${message}`);
        return { success: true, mode: 'LOGGED' };
    }

    try {
        const fromNumber = process.env.TWILIO_PHONE_NUMBER;

        if (!fromNumber) {
            throw new Error('TWILIO_PHONE_NUMBER not configured');
        }

        const result = await twilioClient.messages.create({
            body: message,
            from: fromNumber,
            to: to
        });

        console.log(`✅ SMS sent to ${to} (SID: ${result.sid})`);

        return {
            success: true,
            messageId: result.sid,
            mode: 'SENT'
        };
    } catch (error) {
        console.error(`❌ SMS failed to ${to}:`, error.message);

        // Fallback to logging
        console.log(`📱 SMS (FALLBACK to=${to}): ${message}`);

        return {
            success: false,
            error: error.message,
            mode: 'FAILED'
        };
    }
}

/**
 * Send nominee alert for HIGH-risk transaction
 * @param {string} nomineePhone - Nominee's phone number
 * @param {string} userName - User's name
 * @returns {Promise<object>}
 */
async function sendNomineeAlert(nomineePhone, userName) {
    const message = `⚠️ Possible risky payment detected for ${userName}. If this seems unexpected, please contact them immediately.`;

    return await sendSMS(nomineePhone, message);
}

module.exports = {
    sendSMS,
    sendNomineeAlert
};
