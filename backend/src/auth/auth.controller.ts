import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authservice: AuthService) {}

  @Post('login')
  login(@Body() loginData: any) {
    return this.authservice.login(loginData);
  }

  @Post('forgot-password')
  forgotPassword(@Body() data: { email: string }) {
    console.log('Forgot Password API called:', data.email);

    return this.authservice.forgotPassword(data.email);
  }

  @Post('reset-password')
  resetPassword(
    @Body() data: {
      token: string;
      newPassword: string;
    },
  ) {
    return this.authservice.resetPassword(data);
  }
}