import { Injectable, LoggerService } from '@nestjs/common'
import { Logger } from 'winston'
import { createWinstonLogger } from './config/winston.config'
import { GlobalLoggerOptions, LoggerOptions } from './types/logger-options.type'

@Injectable()
export class AppLoggerService implements LoggerService {
  private readonly logger: Logger
  private readonly defaultServiceName: string
  private currentContext: string
  private static globalOptions: GlobalLoggerOptions = {}

  constructor(options: LoggerOptions) {
    this.logger = createWinstonLogger(options)
    this.defaultServiceName = options.serviceName
    this.currentContext = options.serviceName
  }

  static setGlobalOptions(options: GlobalLoggerOptions): void {
    AppLoggerService.globalOptions = {
      ...AppLoggerService.globalOptions,
      ...options
    }
  }

  static getGlobalOptions(): GlobalLoggerOptions {
    return { ...AppLoggerService.globalOptions }
  }

  setContext(context: string): void {
    this.currentContext = context
  }

  log(message: string, context?: string): void {
    this.logger.info(message, { context: context || this.currentContext })
  }

  error(message: string, trace?: string, context?: string): void {
    this.logger.error(message, {
      trace,
      context: context || this.currentContext
    })
  }

  warn(message: string, context?: string): void {
    this.logger.warn(message, { context: context || this.currentContext })
  }

  debug(message: string, context?: string): void {
    this.logger.debug(message, { context: context || this.currentContext })
  }

  verbose(message: string, context?: string): void {
    this.logger.verbose(message, {
      context: context || this.currentContext
    })
  }

  info(message: string, context?: string): void {
    this.logger.info(message, { context: context || this.currentContext })
  }

  audit(message: string, metadata?: Record<string, any>): void {
    this.logger.info(message, {
      context: this.currentContext,
      logType: 'AUDIT',
      ...metadata
    })
  }

  auditError(
    message: string,
    error?: Error | string,
    metadata?: Record<string, any>
  ): void {
    const errorMessage = error instanceof Error ? error.message : error
    const errorStack = error instanceof Error ? error.stack : undefined

    this.logger.error(message, {
      context: this.currentContext,
      logType: 'AUDIT_ERROR',
      message: errorMessage,
      stack: errorStack,
      ...metadata
    })
  }

  auditWarning(message: string, metadata?: Record<string, any>): void {
    this.logger.warn(message, {
      context: this.currentContext,
      logType: 'AUDIT_WARNING',
      ...metadata
    })
  }

  static createLogger(
    serviceName: string,
    options?: Partial<LoggerOptions>
  ): AppLoggerService {
    const defaultOptions: LoggerOptions = {
      serviceName: 'AppLogger',
      enableConsole: true,
      enableFile: true,
      enableColors: true,
      logDirectory: 'logs'
    }

    const finalOptions = {
      ...defaultOptions,
      ...AppLoggerService.globalOptions,
      ...options,
      serviceName
    }
    return new AppLoggerService(finalOptions)
  }
}
