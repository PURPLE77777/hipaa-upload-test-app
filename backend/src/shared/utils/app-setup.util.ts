import { INestApplication, ValidationPipe } from '@nestjs/common'
import * as cookieParser from 'cookie-parser'
import * as helmet from 'helmet'
import { AppLoggerService } from 'src/modules/app-logger/app-logger.service'
import { AppConfigService } from '../../modules/app-config/app-config.service'
import { EnvConfig } from '../../modules/app-config/schemas'
import { SetupUtil } from './setup.util'

export class AppSetupUtil {
  static initializeDirectories(
    uploadPath: string,
    logDirectory: string,
    auditLogPath: string
  ): void {
    console.log('🔧 Initializing application directories...')

    const requiredDirectories = [
      { path: uploadPath, description: 'Encrypted file storage' },
      { path: logDirectory, description: 'Application logs' },
      { path: auditLogPath, description: 'HIPAA audit logs' }
    ]

    for (const { path: dirPath, description } of requiredDirectories) {
      SetupUtil.ensureDirectoryExists(dirPath)
      console.log(`   ${description}: ${dirPath}`)
    }

    console.log('✓ Directory initialization complete\n')
  }

  static configureApp(app: INestApplication): void {
    const appConfigService = app.get<AppConfigService<EnvConfig>>(
      AppConfigService<EnvConfig>
    )

    // Enable cookie parser for httpOnly cookies (HIPAA compliant)
    app.use(cookieParser())

    app.use(helmet.default())

    // CORS with credentials enabled for httpOnly cookies
    app.enableCors({
      origin: appConfigService.get('CORS_ORIGIN'),
      credentials: true, // Required for httpOnly cookies
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization']
    })

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true
      })
    )

    const apiPrefix = appConfigService.get('API_PREFIX')
    app.setGlobalPrefix(apiPrefix)

    app.enableShutdownHooks()
  }

  static setupGracefulShutdown(app: INestApplication): void {
    const gracefulShutdown = async (signal: string) => {
      const logger = app.get(AppLoggerService)
      logger.info(`Received ${signal}. Starting graceful shutdown...`)

      try {
        await app.close()
        logger.info('Application closed gracefully')
        process.exit(0)
      } catch (error) {
        logger.error(error.message, error.stack)
        process.exit(1)
      }
    }

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'))
    process.on('SIGINT', () => gracefulShutdown('SIGINT'))
    process.on('uncaughtException', error => {
      const logger = app.get(AppLoggerService)
      logger.error(error.message, error.stack)
      gracefulShutdown('uncaughtException')
    })

    process.on('unhandledRejection', (reason, promise) => {
      const logger = app.get(AppLoggerService)
      logger.error(reason as string, undefined, 'unhandledRejection')
      gracefulShutdown('unhandledRejection')
    })
  }

  static logStartupInfo(app: INestApplication, port: number): void {
    const appConfigService = app.get<AppConfigService<EnvConfig>>(
      AppConfigService<EnvConfig>
    )
    const apiPrefix = appConfigService.get('API_PREFIX')

    const logger = app.get(AppLoggerService)
   
  }

  static async setupApplication(
    app: INestApplication,
    uploadPath: string,
    logDirectory: string,
    auditLogPath: string
  ): Promise<void> {
    this.initializeDirectories(uploadPath, logDirectory, auditLogPath)

    this.configureApp(app)

    this.setupGracefulShutdown(app)
  }
}
