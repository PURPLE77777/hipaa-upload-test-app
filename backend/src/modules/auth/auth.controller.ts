import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards
} from '@nestjs/common'
import { Request, Response } from 'express'
import { API_ROUTES, COOKIE } from '../../shared/constants'
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard'
import { AuthService } from './auth.service'
import { LoginDto } from './dto/login.dto'
import { RequestUser } from './interfaces/jwt-payload.interface'

@Controller(API_ROUTES.AUTH.BASE)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post(API_ROUTES.AUTH.LOGIN)
  @HttpCode(HttpStatus.OK)
  async login(
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) response: Response
  ) {
    const result = await this.authService.login(loginDto)

    response.cookie(
      COOKIE.NAMES.ACCESS_TOKEN,
      result.access_token,
      COOKIE.OPTIONS
    )

    return {
      user: result.user,
      message: 'Login successful'
    }
  }

  @Post(API_ROUTES.AUTH.LOGOUT)
  @HttpCode(HttpStatus.OK)
  async logout(@Res({ passthrough: true }) response: Response) {
    response.clearCookie(COOKIE.NAMES.ACCESS_TOKEN, {
      path: COOKIE.OPTIONS.path
    })

    return {
      message: 'Logout successful'
    }
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async getCurrentUser(@Req() request: Request & { user: RequestUser }) {
    const user = request.user

    return {
      user: {
        id: user.userId,
        username: user.username,
        role: user.role
      }
    }
  }
}
