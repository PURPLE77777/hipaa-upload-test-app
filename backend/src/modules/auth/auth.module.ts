import { Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { PassportModule } from '@nestjs/passport'
import type { StringValue } from 'ms'
import { RolesGuard } from '../../shared/guards/roles.guard'
import { AppConfigService } from '../app-config/app-config.service'
import { EnvConfig } from '../app-config/schemas'
import { AuthController } from './auth.controller'
import { AuthService } from './auth.service'
import { JwtStrategy } from './strategies/jwt.strategy'

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      inject: [AppConfigService],
      useFactory: async (appConfigService: AppConfigService<EnvConfig>) => ({
        secret: appConfigService.get('JWT_SECRET'),
        signOptions: {
          expiresIn: appConfigService.get(
            'JWT_EXPIRATION'
          ) as unknown as StringValue
        }
      })
    })
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, RolesGuard],
  exports: [JwtStrategy, PassportModule, RolesGuard]
})
export class AuthModule {}
