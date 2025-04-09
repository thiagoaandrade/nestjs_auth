import { Module } from '@nestjs/common';
import { MailService } from './mail.service';
import { MailerModule } from '@nestjs-modules/mailer';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';

@Module({
    imports: [
        MailerModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory:(configService: ConfigService) => ({
                transport: {
                    host: configService.get<string>('MAIL_HOST'), // Servidor SMTP que irá enviar a mensagem. Do Gmail é smtp.gmail.com
                    port: configService.get<number>('MAIL_PORT'), // Porta do Servidor SMTP
                    secure: false,
                    auth: {
                        user: configService.get<string>('MAIL_USER'), // Email do remetente
                        pass: configService.get<string>('PASS_USER') // Senha do remetente
                    }
                }
            })
        }),
    ],
    providers: [MailService],
    exports: [MailService]
})
export class MailModule {}
