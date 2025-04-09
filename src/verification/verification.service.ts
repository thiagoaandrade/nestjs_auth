import { Injectable } from '@nestjs/common';
import { User } from '@prisma/client';
import { randomBytes } from 'crypto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class VerificationService {
    constructor(
        private readonly prisma: PrismaService,
    ){}

    async findEmailTokenByToken(token: string){
        return await this.prisma.emailConfirmationToken.findUnique({where: {token}})
    }

    

    async createEmailToken(user:User){
        const token = randomBytes(32).toString('hex')
        const expirationDate = new Date(Date.now() + 1000 * 60 * 10)
        
        await this.prisma.emailConfirmationToken.create({data: {
          token: token,
          userId: user.id,
          expiresIn: expirationDate
        }})
    
        return token
    }
}
