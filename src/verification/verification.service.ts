import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { User } from '@prisma/client';
import { randomBytes } from 'crypto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class VerificationService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly configService: ConfigService
    ){}

    async findEmailTokenByToken(token: string){
        return await this.prisma.emailConfirmationToken.findUnique({where: {token}})
    }

    async findEmailTokenByUserId(userId: number){
        return await this.prisma.emailConfirmationToken.findUnique({where: {userId}})
    }

    async deleteEmailToken(token: string){
        return await this.prisma.emailConfirmationToken.delete({where: {token}})
    }

    async createEmailToken(user:User){
        const token = randomBytes(32).toString('hex')
        const expirationDate = new Date(Date.now() + 1000 * this.configService.get<number>('EMAIL_TOKEN_VALIDITY_DURATION_IN_SEC'))
        
        await this.prisma.emailConfirmationToken.create({data: {
          token: token,
          userId: user.id,
          expiresIn: expirationDate
        }})
    
        return token
    }
}
