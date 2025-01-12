import { BadRequestException, Injectable } from '@nestjs/common';
import { SignupDto } from './dto/signup.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}

  async signup(signupDto: SignupDto) {
    const emailExists = await this.userService.findOneByEmail(signupDto)
    if(emailExists){
      throw new BadRequestException('Email already exists')
    }

    const usernameExists = await this.userService.findOneByUsername(signupDto)
    if(usernameExists){
      throw new BadRequestException('Username already exists')
    }

    const user = await this.userService.create(signupDto)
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
