export const env = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL,
  nodeEnv: process.env.NEXT_PUBLIC_NODE_ENV
} as const

export const validateEnv = () => {
  if (!env.apiUrl) {
    throw new Error('NEXT_PUBLIC_API_URL is not defined')
  }
}

if (typeof window !== 'undefined') {
  validateEnv()
}

