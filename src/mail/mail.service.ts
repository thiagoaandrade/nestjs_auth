import { MailerService } from '@nestjs-modules/mailer';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MailService {
    constructor(
        private readonly mailerService: MailerService,
        private readonly configService: ConfigService
    ){}

    async sendVerificationEmail(email: string, token: string){
        const verificationUrl = `${this.configService.get<string>('BACKEND_URL')}/auth/confirm?token=${token}`

        this.mailerService.sendMail({
            from: this.configService.get<string>('MAIL_USER'),
            to: email,
            subject: "Teste2",
            html: `
            <h2>Teste</h2>
            <p>Click <a href=${verificationUrl}>here</a> to confirm your account</p>
            <p>Não quer mais receber nossos e-mails? <a href="#">Clique aqui para sair</a></p>
            `
        })
    }

}
