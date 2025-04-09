import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, Res, Query, HttpCode } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup.dto';
import { JwtAuthGuard } from './guards/jwt.guard';
import { LocalAuthGuard } from './guards/local.guard';
import { Request, Response } from 'express';
import { ConfigService } from '@nestjs/config';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService
  ) {}

  @Post('signup')
  @HttpCode(204)
  async signup(@Body() signupDto: SignupDto) {
    return await this.authService.signup(signupDto);
  }

  @Post('login')
  @UseGuards(LocalAuthGuard)
  async login(@Req() req){
    return await this.authService.login(req.user)
  }

  @Get('confirm')
  async emailConfirm(@Query('token') token: string, @Res() res: Response){
    await this.authService.validateEmail(token)
    return res.redirect(`${this.configService.get<string>('FRONTEND_URL')}/login`)
  }

  @Get('teste')
  @UseGuards(JwtAuthGuard)
  teste(@Req() req: Request){
    return req.user
  }
}
