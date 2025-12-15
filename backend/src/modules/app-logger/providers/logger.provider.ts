import { FactoryProvider } from '@nestjs/common'
import { AppLoggerService } from '../app-logger.service'
import { GlobalLoggerOptions } from '../types/logger-options.type'

export const createLoggerProvider = (
  context: string,
  options?: Partial<GlobalLoggerOptions>
): FactoryProvider<AppLoggerService> => ({
  provide: AppLoggerService,
  useFactory: () => AppLoggerService.createLogger(context, options)
})

export const createNamedLoggerProvider = <T = AppLoggerService>(
  token: string | symbol,
  context: string,
  options?: Partial<GlobalLoggerOptions>
): FactoryProvider<AppLoggerService> => ({
  provide: token,
  useFactory: () => AppLoggerService.createLogger(context, options)
})
