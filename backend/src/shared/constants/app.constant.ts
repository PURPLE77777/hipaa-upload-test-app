export const SECURITY = {
  BCRYPT: {
    SALT_ROUNDS: 10
  },
  ENCRYPTION: {
    ALGORITHM: 'aes-256-cbc',
    IV_LENGTH: 16,
    KEY_LENGTH: 32
  }
} as const

export const UPLOAD = {
  DEFAULT_MAX_SIZE: 10485760, // 10MB in bytes
  SCAN_BUFFER_SIZE: 1024
} as const

export const AUDIT = {
  ACTIONS: {
    LOGIN: 'LOGIN',
    LOGOUT: 'LOGOUT',
    FILE_UPLOAD: 'FILE_UPLOAD',
    FILE_UPLOAD_FAILED: 'FILE_UPLOAD_FAILED',
    FILE_ACCESS: 'FILE_ACCESS',
    FILE_DELETE: 'FILE_DELETE',
    UNAUTHORIZED_ACCESS: 'UNAUTHORIZED_ACCESS'
  },
  RESOURCE_TYPES: {
    FILE: 'FILE',
    USER: 'USER',
    SYSTEM: 'SYSTEM'
  }
} as const

export const CORS = {
  CREDENTIALS: true,
  METHODS: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  ALLOWED_HEADERS: ['Content-Type', 'Authorization']
} as const

export const MESSAGES = {
  SUCCESS: {
    FILE_UPLOADED: 'File uploaded successfully',
    LOGIN_SUCCESS: 'Login successful',
    LOGOUT_SUCCESS: 'Logout successful'
  },
  ERROR: {
    NO_FILE: 'No file provided',
    FILE_TOO_LARGE: 'File size exceeds maximum allowed size',
    INVALID_FILE_TYPE: 'File type not allowed',
    SUSPICIOUS_CONTENT: 'File contains suspicious content',
    FILE_NOT_FOUND: 'File not found',
    INVALID_CREDENTIALS: 'Invalid credentials',
    UNAUTHORIZED: 'Unauthorized',
    INVALID_TOKEN: 'Invalid token'
  }
} as const
