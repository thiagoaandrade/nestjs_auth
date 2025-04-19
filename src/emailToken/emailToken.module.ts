import { Module } from '@nestjs/common';
import { EmailTokenService } from './emailToken.service';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  providers: [EmailTokenService, PrismaService],
  exports: [EmailTokenService]
})
export class EmailTokenModule {}
