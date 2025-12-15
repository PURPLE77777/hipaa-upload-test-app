import { UserRole } from '@/constants'

export interface User {
  id: string
  username: string
  email: string
  role: UserRole
}

export interface LoginCredentials {
  username: string
  password: string
}

export interface AuthResponse {
  user: User
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
}

