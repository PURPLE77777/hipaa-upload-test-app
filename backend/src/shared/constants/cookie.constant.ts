export const COOKIE = {
  NAMES: {
    ACCESS_TOKEN: 'access_token',
  },
  OPTIONS: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict' as const,
    maxAge: 24 * 60 * 60 * 1000,
    path: '/',
  },
} as const

