import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, Res, Query } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup.dto';
import { JwtAuthGuard } from './guards/jwt.guard';
import { LocalAuthGuard } from './guards/local.guard';
import { Request } from 'express';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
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

  @Get('confirm')
  async emailConfirm(@Query('token') token: string){
    return await this.authService.validateEmail(token)
  }

  @Get('teste')
  @UseGuards(JwtAuthGuard)
  teste(@Req() req: Request){
    return req.user
  }
}
