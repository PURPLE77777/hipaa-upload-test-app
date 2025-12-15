import { z } from 'zod'

const commaSeparatedString = z
  .string()
  .transform(val => val.split(',').map(item => item.trim()))

const NodeEnv = z.enum(['development', 'production', 'test'])

export const envSchema = z.object({
  NODE_ENV: NodeEnv,
  PORT: z.coerce.number().int().positive(),
  API_PREFIX: z.string(),

  JWT_SECRET: z
    .string()
    .min(32, 'JWT_SECRET must be at least 32 characters for security')
    .describe('Secret key for JWT token signing'),

  JWT_EXPIRATION: z
    .string()
    .regex(
      /^\d+[smhd]$/,
      'JWT_EXPIRATION must be a valid time string (e.g., 1h, 30m)'
    ),

  ENCRYPTION_KEY: z
    .string()
    .min(32, 'ENCRYPTION_KEY must be at least 32 characters for AES-256')
    .describe('Encryption key for file encryption'),

  CORS_ORIGIN: z
    .string()
    .url('CORS_ORIGIN must be a valid URL')
    .or(z.literal('*')),

  MAX_FILE_SIZE: z.coerce
    .number()
    .int()
    .positive()
    .max(104857600, 'MAX_FILE_SIZE cannot exceed 10MB'), // 10MB

  ALLOWED_FILE_TYPES: commaSeparatedString,

  UPLOAD_PATH: z.string(),

  LOG_DIRECTORY: z.string().default('logs'),
  AUDIT_LOG_PATH: z.string().default('logs/audit')
})

export type EnvConfig = z.infer<typeof envSchema>
