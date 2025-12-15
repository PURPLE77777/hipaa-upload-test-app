export type LogLevel = 'error' | 'warn' | 'info' | 'verbose' | 'debug'

export interface GlobalLoggerOptions {
  enableConsole?: boolean
  enableFile?: boolean
  enableColors?: boolean
  logDirectory?: string
  enableTimespan?: boolean
}

export interface LoggerOptions extends GlobalLoggerOptions {
  serviceName: string
}
