import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy, ExtractJwt } from "passport-jwt";
import { env } from "../env";
import z from "zod";

const tokenSchema = z.object({
    sub: z.string().uuid()
})

export type TypeTokenAuth = z.infer<typeof tokenSchema>

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: Buffer.from(env.JWT_PUBLIC_KEY, "base64"),
            algorithms: ['RS256']
        })
    }

    async validate(payload: TypeTokenAuth) {
        return tokenSchema.parse(payload)
    }

}