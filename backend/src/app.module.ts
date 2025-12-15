import { Module } from '@nestjs/common'
import { AppConfigModule } from './modules/app-config/app-config.module'
import { AppConfigService } from './modules/app-config/app-config.service'
import { EnvConfig, envSchema } from './modules/app-config/schemas'
import { AppLoggerModule } from './modules/app-logger/app-logger.module'
import { AuditModule } from './modules/audit/audit.module'
import { AuthModule } from './modules/auth/auth.module'
import { UploadModule } from './modules/upload/upload.module'

@Module({
  imports: [
    AppConfigModule.forService(envSchema),
    AppLoggerModule.forRootAsync({
      inject: [AppConfigService],
      useFactory: (appConfigService: AppConfigService<EnvConfig>) => ({
        enableConsole: true,
        enableFile: true,
        enableColors: appConfigService.get('NODE_ENV') !== 'production',
        logDirectory: appConfigService.get('LOG_DIRECTORY'),
        enableTimespan: true
      })
    }),
    AuthModule,
    UploadModule,
    AuditModule
  ]
})
export class AppModule {}
