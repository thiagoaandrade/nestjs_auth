import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { SignupDto } from './dto/signup.dto';
import { UserService } from 'src/user/user.service';
import * as bcrypt from "bcrypt"
import { User } from '@prisma/client'
import { JwtService } from '@nestjs/jwt';
import { MailService } from 'src/mail/mail.service';
import { EmailTokenService } from 'src/emailToken/emailToken.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
    private readonly mailService: MailService,
    private readonly emailTokenService: EmailTokenService
  ) {}

  async signup(signupDto: SignupDto) {
    const emailExists = await this.userService.findOneByEmail(signupDto.email)
    if(emailExists){
      throw new BadRequestException('Email already exists')
    }

    const usernameExists = await this.userService.findOneByUsername(signupDto.username)
    if(usernameExists){
      throw new BadRequestException('Username already exists')
    }

    const hashedPassword = await bcrypt.hash(signupDto.password, 10)
    const user = await this.userService.create({
      email: signupDto.email,
      username: signupDto.username,
      password: hashedPassword
    })

    // Método para envio de email
    const emailToken = await this.emailTokenService.createEmailToken(user)
    await this.mailService.sendVerificationEmail(user.email,emailToken)
    
    return 
  }

  async validateUser(username: string, password: string){
    const user: User = await this.userService.findOneByUsername(username)
    if(!user){
      throw new BadRequestException("Invalid Credentials")
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch){
      throw new BadRequestException("Invalid Credentials")
    }

    // Lógica para verificar se tem um email válido
    if(!user.isVerified){
      throw new BadRequestException("This email has not been confirmed.")
    }

    return user
  }

  async login(user: User){
    const payload = { sub: user.id, username: user.username }
    return { access_token: await this.jwtService.signAsync(payload) }
  }

  async validateEmail(token: string){
    const emailToken = await this.emailTokenService.findEmailTokenByToken(token)
    if(!emailToken){
      throw new NotFoundException('Token not found')
    }

    const user = await this.userService.findOneById(emailToken.userId)
    if(!user){
      throw new NotFoundException('User not found')
    }
    if(user.isVerified){
      return { message: "User is already verified" }
    }
    const currentDate = new Date().getTime()

    if(emailToken.expiresIn.getTime() < currentDate){
      return { message: "The token has expired. Please resend the email confirmation link" }
    }

    await this.userService.updateUser(user.id, {isVerified: true})
    await this.emailTokenService.deleteEmailToken(token)

    return { message: "The email has been confirmed" }
  }

  async resendConfirmationEmail(email: string){
    const user = await this.userService.findOneByEmail(email)
    if(!user){
      throw new NotFoundException("User not found")
    }

    const tokenAlreadyExist = await this.emailTokenService.findEmailTokenByUserId(user.id)
    if(tokenAlreadyExist){
      await this.emailTokenService.deleteEmailToken(tokenAlreadyExist.token)
    }
    
    const emailToken = await this.emailTokenService.createEmailToken(user)
    await this.mailService.sendVerificationEmail(user.email, emailToken)

    return { message: ["The confirmation email has been resent"]}
  }
}
