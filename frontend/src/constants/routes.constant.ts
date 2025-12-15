export const API_ROUTES = {
  AUTH: {
    BASE: 'auth',
    LOGIN: 'login',
    LOGOUT: 'logout',
    REFRESH: 'refresh',
  },

  UPLOAD: {
    BASE: 'upload',
    GET_BY_ID: (id: string) => `upload/${id}`,
  },
} as const

export const APP_ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  UPLOAD: '/upload',
} as const

