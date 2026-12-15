
import {
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';

import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      throw new Error('Gmail SMTP credentials are missing in .env');
    }

    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD.replace(/\s/g, ''),
      },
    });
  }

  async sendResetEmail(email: string, resetUrl: string) {
    try {
      const result = await this.transporter.sendMail({
        from: `"Cinema Booking System" <${process.env.GMAIL_USER}>`,
        to: email,
        subject: 'Reset Your Password - Cinema Booking System',

        html: `
          <div style="font-family: Arial; padding: 20px;">
            <h2>Password Reset Request</h2>

            <p>We received a request to reset your password.</p>

            <p>Click the button below to create a new password.</p>

            <a
              href="${resetUrl}"
              style="
                display: inline-block;
                padding: 12px 20px;
                background: #333545;
                color: white;
                text-decoration: none;
                border-radius: 5px;
              "
            >
              Reset Password
            </a>

            <p>This link will expire in 15 minutes.</p>

            <p>
              If you did not request a password reset,
              you can ignore this email.
            </p>
          </div>
        `,
      });

      console.log('Reset email sent successfully:', result.messageId);

      return true;
    } catch (error) {
      console.error('Email sending failed:', error);

      throw new InternalServerErrorException(
        'Unable to send password reset email.',
      );
    }
  }
}
