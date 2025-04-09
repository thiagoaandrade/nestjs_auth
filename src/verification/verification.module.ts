import { Module } from '@nestjs/common';
import { VerificationService } from './verification.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { UserService } from 'src/user/user.service';

@Module({
  providers: [VerificationService, PrismaService],
  exports: [VerificationService]
})
export class VerificationModule {}
