export const APP_CONFIG = {
  NAME: 'Upload System',
  DESCRIPTION: 'Secure, encrypted file storage',
  VERSION: '1.0.0',
} as const

export const STORAGE_KEYS = {
  TOKEN: 'access_token',
} as const 

export const FILE_UPLOAD = {
  MAX_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_TYPES: {
    'application/pdf': ['.pdf'],
    'image/jpeg': ['.jpg', '.jpeg'],
    'image/png': ['.png'],
    'application/msword': ['.doc'],
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  },
  ALLOWED_EXTENSIONS: ['.pdf', '.jpg', '.jpeg', '.png', '.doc', '.docx'],
}

export const MESSAGES = {
  ERROR: {
    GENERIC: 'An error occurred. Please try again.',
    NETWORK: 'Network error. Please check your connection.',
    UNAUTHORIZED: 'You are not authorized to perform this action.',
    SESSION_EXPIRED: 'Your session has expired. Please login again.',
    UPLOAD_FAILED: 'File upload failed. Please try again.',
    INVALID_FILE_TYPE: 'Invalid file type. Please upload a supported file.',
    FILE_TOO_LARGE: 'File is too large. Maximum size is 10MB.',
    VALIDATION_ERROR: 'Validation error. Please check your input.',
    SERVER_ERROR: 'Server error. Please try again later.',
  },
  SUCCESS: {
    LOGIN: 'Login successful!',
    UPLOAD: 'File uploaded successfully!',
    LOGOUT: 'Logged out successfully.',
  },
} as const

export const DEMO_USERS = [
  {
    username: 'admin',
    password: 'admin123',
    role: 'ADMIN' as const,
    description: 'Full access - can upload, delete, view all',
  },
  {
    username: 'user',
    password: 'user123',
    role: 'USER' as const,
    description: 'Can upload and view own files',
  },
  {
    username: 'readonly',
    password: 'readonly123',
    role: 'READONLY' as const,
    description: 'View only - cannot upload',
  },
] as const

