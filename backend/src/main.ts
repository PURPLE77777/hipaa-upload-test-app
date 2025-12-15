import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { AppConfigService } from './modules/app-config/app-config.service'
import { EnvConfig } from './modules/app-config/schemas'
import { AppSetupUtil } from './shared'

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule)
  
    const appConfigService = app.get<AppConfigService<EnvConfig>>(
      AppConfigService<EnvConfig>
    )
  
    AppSetupUtil.initializeDirectories(
      appConfigService.get('UPLOAD_PATH'),
      appConfigService.get('LOG_DIRECTORY'),
      appConfigService.get('AUDIT_LOG_PATH')
    )
    AppSetupUtil.configureApp(app)
    AppSetupUtil.setupGracefulShutdown(app)
  
    const port = appConfigService.get('PORT')
  
    await app.listen(port)
  
    AppSetupUtil.logStartupInfo(app, port)
  } catch (error) {
    throw error
  }
}

bootstrap()
