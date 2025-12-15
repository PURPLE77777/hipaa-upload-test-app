import { Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { UserDB } from 'src/shared/repositories/user.repository'
import { MESSAGES } from '../../shared/constants'
import { AppLoggerService } from '../app-logger/app-logger.service'
import { LoginDto } from './dto/login.dto'

@Injectable()
export class AuthService {
  private readonly logger: AppLoggerService

  constructor(
    private jwtService: JwtService,
    logger: AppLoggerService
  ) {
    this.logger = logger
    this.logger.setContext('AuthService')
  }

  async login(loginDto: LoginDto) {
    this.logger.info(`Login attempt for username: ${loginDto.username}`)

    try {
      const user = UserDB.findByUsername(loginDto.username)

      if (!user) {
        this.logger.warn(`Invalid username attempt: ${loginDto.username}`)
        throw new UnauthorizedException(MESSAGES.ERROR.INVALID_CREDENTIALS)
      }

      if (!user.isActive) {
        this.logger.warn(`Inactive user login attempt: ${loginDto.username}`)
        throw new UnauthorizedException('User account is inactive')
      }

      const isPasswordValid = await UserDB.verifyPassword(
        user,
        loginDto.password
      )

      if (!isPasswordValid) {
        this.logger.warn(`Invalid password for user: ${loginDto.username}`)
        throw new UnauthorizedException(MESSAGES.ERROR.INVALID_CREDENTIALS)
      }

      const payload = {
        username: user.username,
        sub: user.id,
        role: user.role,
        email: user.email
      }

      const result = {
        access_token: this.jwtService.sign(payload),
        user: {
          id: user.id,
          username: user.username,
          role: user.role,
          email: user.email
        }
      }

      this.logger.info(
        `Login successful for user: ${loginDto.username} (role: ${user.role})`
      )

      return result
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error
      }
      this.logger.error(
        `Login error for user ${loginDto.username}: ${error.message}`,
        error.stack
      )
      throw error
    }
  }

  async validateToken(token: string) {
    try {
      const payload = this.jwtService.verify(token)
      this.logger.debug(`Token validated for user: ${payload.username}`)

      return payload
    } catch (error) {
      this.logger.warn(`Token validation failed: ${error.message}`)

      throw new UnauthorizedException(MESSAGES.ERROR.INVALID_TOKEN)
    }
  }
}

