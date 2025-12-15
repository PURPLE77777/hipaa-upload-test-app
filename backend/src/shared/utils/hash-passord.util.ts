import * as bcrypt from 'bcrypt'
import { SECURITY } from "../constants"

export const hashPassword = (password: string): string => {
  return bcrypt.hashSync(password, SECURITY.BCRYPT.SALT_ROUNDS)
}