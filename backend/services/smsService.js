const axios = require('axios');
const logger = require('../utils/logger');

class SMSService {
  constructor() {
    this.apiKey = process.env.SMS_API_KEY;
    this.apiUrl = process.env.SMS_API_URL;
    this.senderId = process.env.SMS_SENDER_ID || 'AGRSCH';
  }

  /**
   * Generate OTP
   */
  generateOTP() {
    return Math.floor(1000 + Math.random() * 9000).toString();
  }

  /**
   * Send OTP via SMS (MSG91)
   */
  async sendOTP(mobile, otp) {
    try {
      // For development, just log the OTP
      if (process.env.NODE_ENV === 'development') {
        logger.info(`OTP for ${mobile}: ${otp}`);
        console.log(`\n📱 OTP for ${mobile}: ${otp}\n`);
        return { success: true, message: 'OTP sent (dev mode)' };
      }

      // Production SMS sending with MSG91
      const response = await axios.post(
        this.apiUrl,
        {
          sender: this.senderId,
          route: '4',
          country: '91',
          sms: [
            {
              message: `Your AgriScheme OTP is ${otp}. Valid for 10 minutes. Do not share with anyone.`,
              to: [mobile]
            }
          ]
        },
        {
          headers: {
            'authkey': this.apiKey,
            'content-type': 'application/json'
          }
        }
      );

      logger.info(`OTP sent to ${mobile}`);
      return { success: true, message: 'OTP sent successfully' };

    } catch (error) {
      logger.error(`SMS sending failed: ${error.message}`);
      throw new Error('Failed to send OTP');
    }
  }

  /**
   * Send application status update
   */
  async sendApplicationUpdate(mobile, applicationNumber, status) {
    try {
      const messages = {
        'Submitted': `Your application ${applicationNumber} has been submitted successfully. Track status on AgriScheme app.`,
        'Under Review': `Your application ${applicationNumber} is under review. You will be notified of updates.`,
        'Documents Requested': `Additional documents required for application ${applicationNumber}. Please upload on AgriScheme app.`,
        'Approved': `Congratulations! Your application ${applicationNumber} has been approved. Benefits will be disbursed soon.`,
        'Rejected': `Your application ${applicationNumber} has been rejected. Check app for details and reapply if eligible.`
      };

      const message = messages[status] || `Application ${applicationNumber} status updated to: ${status}`;

      if (process.env.NODE_ENV === 'development') {
        logger.info(`SMS to ${mobile}: ${message}`);
        console.log(`\n📱 SMS to ${mobile}: ${message}\n`);
        return { success: true };
      }

      await axios.post(
        this.apiUrl,
        {
          sender: this.senderId,
          route: '4',
          country: '91',
          sms: [{ message, to: [mobile] }]
        },
        {
          headers: {
            'authkey': this.apiKey,
            'content-type': 'application/json'
          }
        }
      );

      logger.info(`Application update SMS sent to ${mobile}`);
      return { success: true };

    } catch (error) {
      logger.error(`SMS sending failed: ${error.message}`);
      return { success: false, error: error.message };
    }
  }

  /**
   * Send scheme notification
   */
  async sendSchemeNotification(mobile, schemeName) {
    try {
      const message = `New scheme available: ${schemeName}. Check AgriScheme app for details and apply now!`;

      if (process.env.NODE_ENV === 'development') {
        logger.info(`SMS to ${mobile}: ${message}`);
        return { success: true };
      }

      await axios.post(
        this.apiUrl,
        {
          sender: this.senderId,
          route: '4',
          country: '91',
          sms: [{ message, to: [mobile] }]
        },
        {
          headers: {
            'authkey': this.apiKey,
            'content-type': 'application/json'
          }
        }
      );

      return { success: true };

    } catch (error) {
      logger.error(`SMS sending failed: ${error.message}`);
      return { success: false };
    }
  }

  /**
   * Send bulk SMS to multiple farmers
   */
  async sendBulkSMS(mobiles, message) {
    try {
      if (process.env.NODE_ENV === 'development') {
        logger.info(`Bulk SMS to ${mobiles.length} farmers: ${message}`);
        return { success: true, sent: mobiles.length };
      }

      const response = await axios.post(
        this.apiUrl,
        {
          sender: this.senderId,
          route: '4',
          country: '91',
          sms: [{ message, to: mobiles }]
        },
        {
          headers: {
            'authkey': this.apiKey,
            'content-type': 'application/json'
          }
        }
      );

      logger.info(`Bulk SMS sent to ${mobiles.length} farmers`);
      return { success: true, sent: mobiles.length };

    } catch (error) {
      logger.error(`Bulk SMS failed: ${error.message}`);
      return { success: false, error: error.message };
    }
  }
}

module.exports = new SMSService();

// Made with Bob
