
import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { JwtService } from '@nestjs/jwt';
import { MailService } from '../mail/mail.service';
import { createHash, randomBytes } from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly jwtService: JwtService,
    private readonly mailService: MailService,
  ) {}

  async login(loginData: any) {
    const { email, password } = loginData;

    
    if (!email || !password) {
      throw new UnauthorizedException(
        'email and password are required',
      );
    }

    
    const result = await this.databaseService.query(
      `SELECT user_id, name, email,password, role
       FROM users
       WHERE email = $1`,
      [email],
    );

    if (result.rows.length === 0) {
      throw new UnauthorizedException(
        'Invalid email or password',
      );
    }

    const user = result.rows[0];

    
    if (user.password !== password) {
      throw new UnauthorizedException(
        'Invalid email or password',
      );
    }

    
    const accessToken = this.jwtService.sign({
      sub: user.user_id,
      email: user.email,
      role: user.role,
    });

    
    return {
      message: 'Login successful',
      access_token: accessToken,
      user: {
        user_id: user.user_id,
        name: user.name,
        email: user.email,
        
        role: user.role,
      },
    };
  }

  async forgotPassword(email: string) {
  if (!email) {
    throw new BadRequestException('Email is required.');
  }

  // Find user by email
  const result = await this.databaseService.query(
    `SELECT user_id, email
     FROM users
     WHERE email = $1`,
    [email],
  );
  
  // Return same response whether email exists or not
  if (result.rows.length === 0) {
    return {
      message:
        'If an account exists with this email, a reset link will be sent.',
    };
  }

  const user = result.rows[0];

  // Generate secure random token
  const resetToken = randomBytes(32).toString('hex');

  // Hash the token before storing it
  const tokenHash = createHash('sha256')
    .update(resetToken)
    .digest('hex');

  // Token expires after 15 minutes
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

  // Remove previous unused reset tokens for this user
  await this.databaseService.query(
    `DELETE FROM password_reset_tokens
     WHERE user_id = $1 AND used = false`,
    [user.user_id],
  );

  // Save hashed token
  await this.databaseService.query(
    `INSERT INTO password_reset_tokens
      (user_id, token_hash, expires_at)
     VALUES ($1, $2, $3)`,
    [user.user_id, tokenHash, expiresAt],
  );

  // Create frontend reset URL
 

console.log('User found:', user.email);

// Create frontend reset URL
const resetUrl =
  `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

console.log('Attempting to send reset email to:', user.email);

// Send reset email
await this.mailService.sendResetEmail(user.email, resetUrl);

console.log('Forgot password email process completed');

  // Send reset email
  await this.mailService.sendResetEmail(user.email, resetUrl);

  return {
    message:
      'If an account exists with this email, a reset link will be sent.',
  };
}

  async resetPassword(data: {token: string;newPassword: string;}) {
    const { token, newPassword } = data;

    // Validate input
    if (!token || !newPassword) {
      throw new BadRequestException(
        'Token and new password are required.',
      );
    }

    if (newPassword.length < 8) {
      throw new BadRequestException(
        'Password must contain at least 8 characters.',
      );
    }

    // Hash the received reset token
    const tokenHash = createHash('sha256')
      .update(token)
      .digest('hex');

    // Start database transaction
    const client = await this.databaseService.getPool().connect();

    try {
      await client.query('BEGIN');

      // Find valid, unused token
      const result = await client.query(
        `SELECT password_id, user_id
        FROM password_reset_tokens
        WHERE token_hash = $1
          AND expires_at > NOW()
          AND used = false
        FOR UPDATE`,
        [tokenHash],
      );

      if (result.rows.length === 0) {
        throw new BadRequestException(
          'Invalid or expired password reset link.',
        );
      }

      const resetRecord = result.rows[0];

      // Update password as plain text
      await client.query(
        `UPDATE users
        SET password = $1
        WHERE user_id = $2`,
        [newPassword, resetRecord.user_id],
      );

      // Mark reset token as used
      await client.query(
        `UPDATE password_reset_tokens
        SET used = true
        WHERE password_id = $1`,
        [resetRecord.password_id],
      );

      await client.query('COMMIT');

      return {
        message: 'Password reset successful. Please login with your new password.',
      };

    } catch (error) {
      await client.query('ROLLBACK');
      throw error;

    } finally {
      client.release();
    }
  }

}
