import { Injectable } from '@nestjs/common';
import { SignupDto } from 'src/auth/dto/signup.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UserService {
    constructor(private readonly prisma: PrismaService) {}

    async create(dto: SignupDto){
        const newUser = await this.prisma.user.create({data:{
            email: dto.email,
            username: dto.username,
            password: dto.password
        }})

        return {id: newUser.id}
    }

    async findOneByEmail(dto: SignupDto){
        return await this.prisma.user.findUnique({where: { email: dto.email }})
    }

    async findOneByUsername(dto: SignupDto){
        return await this.prisma.user.findUnique({where: { username: dto.username}})
    }
}
