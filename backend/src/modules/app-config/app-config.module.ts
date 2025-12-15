import { DynamicModule, Global, Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { ZodSchema } from 'zod'
import { AppConfigService } from './app-config.service'
import { envSchema } from './schemas'

@Global()
@Module({})
export class AppConfigModule {
  static forService(schema: ZodSchema = envSchema): DynamicModule {
    return {
      module: AppConfigModule,
      imports: [
        ConfigModule.forRoot({
          envFilePath:
            process.env.NODE_ENV === 'production' ? '.env.production' : '.env.development',
          validate: (config: Record<string, unknown>) => schema.parse(config) as Record<string, unknown>
        })
      ],  
      providers: [AppConfigService],
      exports: [AppConfigService]
    }
  }
}
