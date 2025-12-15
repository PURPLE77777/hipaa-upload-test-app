import * as bcrypt from 'bcrypt'
import { User, UserRole, USERS_DB } from "../constants"
import { hashPassword } from "../utils"

export const UserDB = {
  findByUsername(username: string): User | undefined {
    return USERS_DB.get(username)
  },

  findById(id: string): User | undefined {
    for (const user of USERS_DB.values()) {
      if (user.id === id) {
        return user
      }
    }

    return undefined
  },

  getAllUsers(): User[] {
    return Array.from(USERS_DB.values())
  },

  addUser(
    username: string,
    password: string,
    role: UserRole,
    email: string
  ): User {
    const newUser: User = {
      id: (USERS_DB.size + 1).toString(),
      username,
      passwordHash: hashPassword(password),
      role,
      email,
      createdAt: new Date(),
      isActive: true
    }
    USERS_DB.set(username, newUser)

    return newUser
  },

  updateUser(username: string, updates: Partial<User>): User | undefined {
    const user = USERS_DB.get(username)
    if (!user) {
      return undefined
    }

    const updatedUser = { ...user, ...updates }
    USERS_DB.set(username, updatedUser)

    return updatedUser
  },

  deleteUser(username: string): boolean {
    return USERS_DB.delete(username)
  },

  async verifyPassword(user: User, password: string): Promise<boolean> {
    return bcrypt.compare(password, user.passwordHash)
  }
}
