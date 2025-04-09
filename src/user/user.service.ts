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
         
        return newUser
    }

    async findOneByEmail(email: string){
        return await this.prisma.user.findUnique({where: { email }})
    }

    async findOneByUsername(username: string){
        return await this.prisma.user.findUnique({where: { username}})
    }

    async findOneById(id: number){
        return await this.prisma.user.findUnique({where: { id }})
    }

    async updateUser(id: number, data: any){
        return await this.prisma.user.update({where: {id}, data: {...data}})
    }
}
