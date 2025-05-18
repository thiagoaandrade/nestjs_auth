import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy, VerifyCallback } from "passport-google-oauth2";

@Injectable()
export class GoogleOauthStrategy extends PassportStrategy(Strategy, 'google'){
    constructor(private readonly configService: ConfigService){
        super({
            clientID: configService.get<string>('CLIENT_ID'),
            clientSecret: configService.get<string>('CLIENT_SECRET'),
            callbackURL: configService.get<string>('CALLBACK_URL'),
            scope: ['profile', 'email']
        })
    }

    async validate(accessToken: string, refreshToken: string, profile: any, done: VerifyCallback): Promise<any>{
        const { name, emails } = profile

        const user = {
            provider: 'google',
            email: emails[0].value,
            username: `${name.givenName}${name.familyName}`
        }
        
        done(null, user)
    }
}