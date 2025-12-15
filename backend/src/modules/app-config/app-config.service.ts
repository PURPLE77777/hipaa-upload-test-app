
import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

@Injectable()
export class AppConfigService<T = any> {
  constructor(private readonly configService: ConfigService<T>) {}

  get<K extends keyof T>(key: K): T[K] {
    return this.configService.getOrThrow(key as any)
  }
}
