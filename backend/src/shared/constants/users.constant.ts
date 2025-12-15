import { hashPassword } from '../utils'
import { UserRole } from './roles.constant'

export interface User {
  id: string
  username: string
  passwordHash: string
  role: UserRole
  email: string
  createdAt: Date
  isActive: boolean
}

export const USERS_DB: Map<string, User> = new Map()


const initializeUsers = () => {
  const adminUser: User = {
    id: '1',
    username: 'admin',
    passwordHash: hashPassword('admin123'),
    role: UserRole.ADMIN,
    email: 'admin@example.com',
    createdAt: new Date('2025-01-01'),
    isActive: true
  }

  const regularUser: User = {
    id: '2',
    username: 'user',
    passwordHash: hashPassword('user123'),
    role: UserRole.USER,
    email: 'user@example.com',
    createdAt: new Date('2025-01-01'),
    isActive: true
  }

  const readonlyUser: User = {
    id: '3',
    username: 'readonly',
    passwordHash: hashPassword('readonly123'),
    role: UserRole.READONLY,
    email: 'readonly@example.com',
    createdAt: new Date('2025-01-01'),
    isActive: true
  }

  USERS_DB.set(adminUser.username, adminUser)
  USERS_DB.set(regularUser.username, regularUser)
  USERS_DB.set(readonlyUser.username, readonlyUser)
}

initializeUsers()

