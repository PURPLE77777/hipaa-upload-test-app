import { Injectable, UnauthorizedException } from '@nestjs/common'
import { PassportStrategy } from '@nestjs/passport'
import { Request } from 'express'
import { ExtractJwt, Strategy } from 'passport-jwt'
import { COOKIE, MESSAGES } from '../../../shared/constants'
import { AppConfigService } from '../../app-config/app-config.service'
import { EnvConfig } from '../../app-config/schemas'
import { JwtPayload, RequestUser } from '../interfaces/jwt-payload.interface'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private appConfigService: AppConfigService<EnvConfig>) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (request: Request) => {
          return request?.cookies?.[COOKIE.NAMES.ACCESS_TOKEN]
        },
        ExtractJwt.fromAuthHeaderAsBearerToken()
      ]),
      ignoreExpiration: false,
      secretOrKey: appConfigService.get('JWT_SECRET')
    })
  }

  async validate(payload: JwtPayload): Promise<RequestUser> {
    if (!payload.sub) {
      throw new UnauthorizedException(MESSAGES.ERROR.UNAUTHORIZED)
    }

    return {
      userId: payload.sub,
      username: payload.username,
      role: payload.role
    }
  }
}
