import { UserRole } from '../../../shared/constants'

export interface JwtPayload {
  sub: string
  username: string
  role: UserRole
  email: string
  iat?: number
  exp?: number
}

export interface RequestUser {
  userId: string
  username: string
  role: UserRole
}
