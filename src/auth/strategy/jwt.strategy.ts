import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy,  } from 'passport-jwt'
import { AccessTokenPayload } from "src/types/AccessTokenPayload";


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy){
    constructor(private readonly configService: ConfigService){
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.get('JWT_SECRET')
        })
    }

    async validate(payload: AccessTokenPayload){
        console.log("Aqui é o payload: ", payload)
        return { userId: payload.sub, username: payload.username } // Todo retorno do método validate das strategys sempre será armazenado em um objeto user dentro de request. Fica req.user
    }
}