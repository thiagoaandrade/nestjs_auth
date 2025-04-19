import { Controller, Get, Post, Body, UseGuards, Req, Res, Query } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup.dto';
import { JwtAuthGuard } from './guards/jwt.guard';
import { LocalAuthGuard } from './guards/local.guard';
import { Request, Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { resendEmailDto } from './dto/resend-email.dto';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService
  ) {}

  @Post('signup')
  async signup(@Body() signupDto: SignupDto) {
    return await this.authService.signup(signupDto);
  }

  @Post('login')
  @UseGuards(LocalAuthGuard)
  async login(@Req() req){
    return await this.authService.login(req.user)
  }

  @Post('confirm')
  async emailConfirm(@Query('token') token: string, @Res({passthrough: true}) res: Response){
    return await this.authService.validateEmail(token)
    // return res.redirect(`${this.configService.get<string>('FRONTEND_URL')}/login`)
  }

  @Get('teste')
  @UseGuards(JwtAuthGuard)
  teste(@Req() req: Request){
    return req.user
  }

  @Post('resend')
  @UseGuards(ThrottlerGuard)
  @Throttle({default: {ttl: 30000, limit: 1}})
  async resendEmail(@Body() resendEmailDto: resendEmailDto){
    return await this.authService.resendConfirmationEmail(resendEmailDto.email)
  }
}
