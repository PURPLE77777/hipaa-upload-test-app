import { DynamicModule, Global, Module, Provider } from '@nestjs/common'
import { AppLoggerService } from './app-logger.service'
import { createLoggerProvider } from './providers/logger.provider'
import { GlobalLoggerOptions } from './types/logger-options.type'

@Global()
@Module({})
export class AppLoggerModule {
  static forRoot(options: GlobalLoggerOptions = {}): DynamicModule {
    AppLoggerService.setGlobalOptions(options)

    const loggerProvider: Provider = {
      provide: AppLoggerService,
      useFactory: () =>
        new AppLoggerService({
          serviceName: 'AppLogger',
          ...options
        })
    }

    return {
      module: AppLoggerModule,
      providers: [loggerProvider],
      exports: [AppLoggerService]
    }
  }

  static forRootAsync(options: {
    inject?: any[]
    useFactory: (
      ...args: any[]
    ) => Promise<GlobalLoggerOptions> | GlobalLoggerOptions
  }): DynamicModule {
    const loggerProvider: Provider = {
      provide: AppLoggerService,
      inject: options.inject || [],
      useFactory: async (...args: any[]) => {
        const globalOptions = await options.useFactory(...args)
        AppLoggerService.setGlobalOptions(globalOptions)

        return new AppLoggerService({
          serviceName: 'AppLogger',
          ...globalOptions
        })
      }
    }

    return {
      module: AppLoggerModule,
      providers: [loggerProvider],
      exports: [AppLoggerService]
    }
  }

  static forFeature(
    serviceName: string,
    options?: Partial<GlobalLoggerOptions>
  ): DynamicModule {
    const loggerProvider = createLoggerProvider(serviceName, options)

    return {
      module: AppLoggerModule,
      providers: [loggerProvider],
      exports: [AppLoggerService]
    }
  }
}
