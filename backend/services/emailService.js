const nodemailer = require('nodemailer');
const logger = require('../utils/logger');

class EmailService {
  constructor() {
    this.transporter = null;
    this.initializeTransporter();
  }

  /**
   * Initialize email transporter
   */
  initializeTransporter() {
    try {
      this.transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST || 'smtp.gmail.com',
        port: process.env.EMAIL_PORT || 587,
        secure: false, // true for 465, false for other ports
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASSWORD
        }
      });

      logger.info('Email transporter initialized');
    } catch (error) {
      logger.error(`Email transporter initialization failed: ${error.message}`);
    }
  }

  /**
   * Generate OTP
   */
  generateOTP() {
    return Math.floor(1000 + Math.random() * 9000).toString();
  }

  /**
   * Send OTP via Email
   */
  async sendOTP(email, otp) {
    try {
      // Check if email credentials are configured
      const hasEmailConfig = process.env.EMAIL_USER && process.env.EMAIL_PASSWORD;

      // Fall back to console only when credentials are absent (e.g. local dev without email setup)
      if (!hasEmailConfig) {
        logger.info(`OTP for ${email}: ${otp}`);
        console.log(`\n📧 ========================================`);
        console.log(`📧 OTP for ${email}: ${otp}`);
        console.log(`📧 ========================================\n`);
        return { success: true, message: 'OTP sent (no email config)' };
      }

      // Production email sending
      const mailOptions = {
        from: `"AgriScheme" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: 'Your AgriScheme OTP Code',
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background-color: #4CAF50; color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }
              .content { background-color: #f9f9f9; padding: 30px; border-radius: 0 0 5px 5px; }
              .otp-box { background-color: #fff; border: 2px dashed #4CAF50; padding: 20px; text-align: center; margin: 20px 0; border-radius: 5px; }
              .otp-code { font-size: 32px; font-weight: bold; color: #4CAF50; letter-spacing: 5px; }
              .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }
              .warning { color: #d32f2f; font-weight: bold; margin-top: 15px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🌾 AgriScheme</h1>
              </div>
              <div class="content">
                <h2>Your OTP Code</h2>
                <p>Hello,</p>
                <p>You have requested to login to your AgriScheme account. Please use the following OTP to complete your login:</p>
                
                <div class="otp-box">
                  <div class="otp-code">${otp}</div>
                </div>
                
                <p><strong>This OTP is valid for 10 minutes.</strong></p>
                
                <p class="warning">⚠️ Do not share this OTP with anyone. AgriScheme will never ask for your OTP.</p>
                
                <p>If you did not request this OTP, please ignore this email or contact our support team.</p>
                
                <p>Best regards,<br>AgriScheme Team</p>
              </div>
              <div class="footer">
                <p>This is an automated email. Please do not reply to this message.</p>
                <p>&copy; 2024 AgriScheme. All rights reserved.</p>
              </div>
            </div>
          </body>
          </html>
        `
      };

      const info = await this.transporter.sendMail(mailOptions);
      logger.info(`OTP email sent to ${email}: ${info.messageId}`);
      return { success: true, message: 'OTP sent successfully' };

    } catch (error) {
      logger.error(`Email sending failed: ${error.message}`);
      throw new Error('Failed to send OTP email');
    }
  }

  /**
   * Send password reset OTP
   */
  async sendPasswordResetOTP(email, name, otp) {
    try {
      const hasEmailConfig = process.env.EMAIL_USER && process.env.EMAIL_PASSWORD;

      if (!hasEmailConfig) {
        logger.info(`Password reset OTP for ${email}: ${otp}`);
        console.log(`\n🔑 ========================================`);
        console.log(`🔑 Password Reset OTP for ${email}: ${otp}`);
        console.log(`🔑 ========================================\n`);
        return { success: true, message: 'OTP sent (no email config)' };
      }

      const firstName = name ? name.split(' ')[0] : 'Farmer';

      const mailOptions = {
        from: `"AgriScheme" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: 'Reset Your AgriScheme Password',
        html: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/></head>
<body style="margin:0;padding:0;background:#f5f7fb;font-family:'Segoe UI',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f7fb;padding:32px 16px;">
  <tr><td align="center">
    <table width="520" cellpadding="0" cellspacing="0" style="max-width:520px;width:100%;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
      <tr>
        <td style="background:linear-gradient(135deg,#154212 0%,#1e6118 100%);padding:32px 40px;text-align:center;">
          <p style="margin:0 0 6px;color:rgba(255,255,255,0.65);font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">AgriScheme</p>
          <h1 style="margin:0;color:#fff;font-size:24px;font-weight:800;">Password Reset</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:36px 40px;">
          <p style="margin:0 0 16px;font-size:15px;color:#374151;">Hi ${firstName},</p>
          <p style="margin:0 0 24px;font-size:15px;color:#6b7280;line-height:1.6;">We received a request to reset your password. Use the code below — it's valid for <strong>15 minutes</strong>.</p>
          <div style="background:#f0fdf4;border:2px dashed #154212;border-radius:12px;padding:28px 20px;text-align:center;margin:0 0 28px;">
            <p style="margin:0 0 8px;font-size:12px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:1.5px;">Your Reset Code</p>
            <div style="font-size:40px;font-weight:900;color:#154212;letter-spacing:12px;">${otp}</div>
          </div>
          <div style="background:#fff7ed;border-left:4px solid #f97316;border-radius:8px;padding:14px 16px;margin:0 0 24px;">
            <p style="margin:0;font-size:13px;color:#9a3412;line-height:1.5;">⚠️ <strong>Never share this code.</strong> AgriScheme will never ask for your OTP. If you didn't request this, you can safely ignore this email — your password won't change.</p>
          </div>
          <p style="margin:0;font-size:14px;color:#374151;">Best regards,<br/><strong style="color:#154212;">AgriScheme Team</strong></p>
        </td>
      </tr>
      <tr>
        <td style="background:#f9fafb;padding:18px 40px;text-align:center;border-top:1px solid #f3f4f6;">
          <p style="margin:0;font-size:12px;color:#9ca3af;">This code expires in 15 minutes. © ${new Date().getFullYear()} AgriScheme.</p>
        </td>
      </tr>
    </table>
  </td></tr>
</table>
</body></html>`
      };

      const info = await this.transporter.sendMail(mailOptions);
      logger.info(`Password reset OTP sent to ${email}: ${info.messageId}`);
      return { success: true, message: 'Password reset OTP sent successfully' };

    } catch (error) {
      logger.error(`Password reset email failed: ${error.message}`);
      throw new Error('Failed to send password reset email');
    }
  }

  /**
   * Send application status update
   */
  async sendApplicationUpdate(email, applicationNumber, status) {
    try {
      const statusMessages = {
        'Submitted': {
          subject: 'Application Submitted Successfully',
          message: 'Your application has been submitted successfully.',
          color: '#2196F3'
        },
        'Under Review': {
          subject: 'Application Under Review',
          message: 'Your application is currently under review.',
          color: '#FF9800'
        },
        'Documents Requested': {
          subject: 'Additional Documents Required',
          message: 'Additional documents are required for your application.',
          color: '#FF5722'
        },
        'Approved': {
          subject: 'Application Approved! 🎉',
          message: 'Congratulations! Your application has been approved.',
          color: '#4CAF50'
        },
        'Rejected': {
          subject: 'Application Status Update',
          message: 'Your application has been reviewed.',
          color: '#F44336'
        }
      };

      const statusInfo = statusMessages[status] || {
        subject: 'Application Status Update',
        message: `Your application status has been updated to: ${status}`,
        color: '#9E9E9E'
      };

      if (process.env.NODE_ENV === 'development') {
        logger.info(`Email to ${email}: Application ${applicationNumber} - ${status}`);
        console.log(`\n📧 Email to ${email}: Application ${applicationNumber} - ${status}\n`);
        return { success: true };
      }

      const mailOptions = {
        from: `"AgriScheme" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: statusInfo.subject,
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background-color: ${statusInfo.color}; color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }
              .content { background-color: #f9f9f9; padding: 30px; border-radius: 0 0 5px 5px; }
              .status-box { background-color: #fff; border-left: 4px solid ${statusInfo.color}; padding: 15px; margin: 20px 0; }
              .app-number { font-weight: bold; color: ${statusInfo.color}; }
              .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🌾 AgriScheme</h1>
              </div>
              <div class="content">
                <h2>Application Status Update</h2>
                <div class="status-box">
                  <p><strong>Application Number:</strong> <span class="app-number">${applicationNumber}</span></p>
                  <p><strong>Status:</strong> ${status}</p>
                </div>
                <p>${statusInfo.message}</p>
                <p>You can track your application status anytime by logging into the AgriScheme app.</p>
                <p>Best regards,<br>AgriScheme Team</p>
              </div>
              <div class="footer">
                <p>This is an automated email. Please do not reply to this message.</p>
                <p>&copy; 2024 AgriScheme. All rights reserved.</p>
              </div>
            </div>
          </body>
          </html>
        `
      };

      await this.transporter.sendMail(mailOptions);
      logger.info(`Application update email sent to ${email}`);
      return { success: true };

    } catch (error) {
      logger.error(`Email sending failed: ${error.message}`);
      return { success: false, error: error.message };
    }
  }

  /**
   * Send new scheme notification to a single farmer
   */
  async sendSchemeNotification(email, farmerName, scheme) {
    const hasEmailConfig = process.env.EMAIL_USER && process.env.EMAIL_PASSWORD;
    if (!hasEmailConfig) {
      logger.info(`[No email config] Scheme notification for ${email}: ${scheme.name}`);
      return { success: true };
    }

    const benefitLine = scheme.benefitAmount
      ? `<p style="margin:8px 0;"><strong style="color:#154212;">Benefit:</strong> ₹${Number(scheme.benefitAmount).toLocaleString('en-IN')}</p>`
      : '';
    const stateLine = scheme.state && scheme.state !== 'All'
      ? `<p style="margin:8px 0;"><strong style="color:#154212;">State:</strong> ${scheme.state}</p>`
      : `<p style="margin:8px 0;"><strong style="color:#154212;">Coverage:</strong> All India</p>`;
    const categoryLine = scheme.category
      ? `<p style="margin:8px 0;"><strong style="color:#154212;">Category:</strong> ${scheme.category}</p>`
      : '';
    const descSnippet = scheme.description
      ? scheme.description.substring(0, 200) + (scheme.description.length > 200 ? '…' : '')
      : 'A new government scheme is now available for eligible farmers.';
    const greeting = farmerName ? `Dear ${farmerName.split(' ')[0]},` : 'Dear Farmer,';

    const mailOptions = {
      from: `"AgriScheme" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `New Scheme Added: ${scheme.name} 🌾`,
      html: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>New Scheme – AgriScheme</title>
</head>
<body style="margin:0;padding:0;background:#f5f7fb;font-family:'Segoe UI',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f7fb;padding:32px 16px;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">

      <!-- HEADER -->
      <tr>
        <td style="background:linear-gradient(135deg,#154212 0%,#1e6118 100%);padding:32px 40px;text-align:center;">
          <p style="margin:0 0 8px 0;color:rgba(255,255,255,0.7);font-size:13px;font-weight:600;letter-spacing:2px;text-transform:uppercase;">AgriScheme</p>
          <h1 style="margin:0;color:#fff;font-size:26px;font-weight:800;line-height:1.3;">New Government Scheme<br/>Now Available!</h1>
        </td>
      </tr>

      <!-- NEW BADGE -->
      <tr>
        <td style="background:#f0fdf4;padding:14px 40px;text-align:center;border-bottom:1px solid #dcfce7;">
          <span style="display:inline-block;background:#154212;color:#fff;font-size:12px;font-weight:700;padding:4px 14px;border-radius:20px;letter-spacing:1px;text-transform:uppercase;">
            🆕 Just Added
          </span>
        </td>
      </tr>

      <!-- BODY -->
      <tr>
        <td style="padding:32px 40px;">
          <p style="margin:0 0 20px;font-size:15px;color:#374151;">${greeting}</p>
          <p style="margin:0 0 24px;font-size:15px;color:#6b7280;line-height:1.6;">A new government scheme has been added to AgriScheme. You may be eligible — check the details below.</p>

          <!-- Scheme card -->
          <div style="background:#f9fafb;border:2px solid #dcfce7;border-radius:12px;padding:24px;margin-bottom:24px;">
            <h2 style="margin:0 0 16px;font-size:20px;font-weight:800;color:#154212;">${scheme.name}</h2>
            ${stateLine}
            ${categoryLine}
            ${benefitLine}
            <p style="margin:16px 0 0;font-size:14px;color:#6b7280;line-height:1.7;border-top:1px solid #e5e7eb;padding-top:16px;">${descSnippet}</p>
          </div>

          <!-- CTA -->
          <div style="text-align:center;margin:28px 0;">
            <a href="http://localhost:5000/schemes.html" style="display:inline-block;background:#154212;color:#fff;text-decoration:none;font-size:15px;font-weight:700;padding:14px 36px;border-radius:10px;">
              View Scheme Details →
            </a>
          </div>

          <p style="margin:24px 0 0;font-size:14px;color:#6b7280;line-height:1.6;">Log in to AgriScheme to see if you qualify and start your application.</p>
          <p style="margin:16px 0 0;font-size:14px;color:#374151;">Best regards,<br/><strong style="color:#154212;">AgriScheme Team</strong></p>
        </td>
      </tr>

      <!-- FOOTER -->
      <tr>
        <td style="background:#f9fafb;padding:20px 40px;text-align:center;border-top:1px solid #f3f4f6;">
          <p style="margin:0;font-size:12px;color:#9ca3af;">You're receiving this because you're registered on AgriScheme.</p>
          <p style="margin:6px 0 0;font-size:12px;color:#9ca3af;">© ${new Date().getFullYear()} AgriScheme. Empowering Rural Growth.</p>
        </td>
      </tr>

    </table>
  </td></tr>
</table>
</body>
</html>`
    };

    try {
      const info = await this.transporter.sendMail(mailOptions);
      logger.info(`Scheme notification sent to ${email}: ${info.messageId}`);
      return { success: true };
    } catch (error) {
      logger.error(`Scheme notification failed for ${email}: ${error.message}`);
      return { success: false, error: error.message };
    }
  }

  /**
   * Notify all farmers about a new scheme — fires in batches to avoid SMTP limits
   */
  async notifyAllFarmers(farmers, scheme) {
    if (!farmers || farmers.length === 0) return { sent: 0, failed: 0 };

    const BATCH_SIZE = 10;
    const BATCH_DELAY_MS = 1000; // 1 second between batches
    let sent = 0;
    let failed = 0;

    logger.info(`Sending scheme notification to ${farmers.length} farmers for: ${scheme.name}`);

    for (let i = 0; i < farmers.length; i += BATCH_SIZE) {
      const batch = farmers.slice(i, i + BATCH_SIZE);
      await Promise.all(
        batch.map(async (farmer) => {
          const result = await this.sendSchemeNotification(farmer.email, farmer.name, scheme);
          if (result.success) sent++;
          else failed++;
        })
      );
      if (i + BATCH_SIZE < farmers.length) {
        await new Promise(resolve => setTimeout(resolve, BATCH_DELAY_MS));
      }
    }

    logger.info(`Scheme notification complete: ${sent} sent, ${failed} failed`);
    return { sent, failed };
  }

  /**
   * Send bulk emails to multiple farmers
   */
  async sendBulkEmail(emails, subject, message) {
    try {
      if (process.env.NODE_ENV === 'development') {
        logger.info(`Bulk email to ${emails.length} farmers: ${subject}`);
        return { success: true, sent: emails.length };
      }

      const mailOptions = {
        from: `"AgriScheme" <${process.env.EMAIL_USER}>`,
        bcc: emails, // Use BCC for bulk emails
        subject: subject,
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background-color: #4CAF50; color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }
              .content { background-color: #f9f9f9; padding: 30px; border-radius: 0 0 5px 5px; }
              .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🌾 AgriScheme</h1>
              </div>
              <div class="content">
                ${message}
              </div>
              <div class="footer">
                <p>This is an automated email. Please do not reply to this message.</p>
                <p>&copy; 2024 AgriScheme. All rights reserved.</p>
              </div>
            </div>
          </body>
          </html>
        `
      };

      await this.transporter.sendMail(mailOptions);
      logger.info(`Bulk email sent to ${emails.length} farmers`);
      return { success: true, sent: emails.length };

    } catch (error) {
      logger.error(`Bulk email failed: ${error.message}`);
      return { success: false, error: error.message };
    }
  }
}

module.exports = new EmailService();

// Made with Bob