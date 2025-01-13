import { BadRequestException, Injectable } from '@nestjs/common';
import { SignupDto } from './dto/signup.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { UserService } from 'src/user/user.service';
import * as bcrypt from "bcrypt"

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}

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
  }

  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateAuthDto: UpdateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
