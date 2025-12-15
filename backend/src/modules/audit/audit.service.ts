import { Injectable } from '@nestjs/common'
import { SetupUtil } from '../../shared'
import { AppConfigService } from '../app-config/app-config.service'
import { EnvConfig } from '../app-config/schemas'
import { AppLoggerService } from '../app-logger/app-logger.service'

interface AuditLog {
  timestamp: string
  userId: string
  action: string
  resourceType?: string
  resourceId?: string
  details?: any
  ipAddress?: string
  userAgent?: string
  success?: boolean
}

@Injectable()
export class AuditService {
  private readonly auditLogPath: string
  private readonly logger: AppLoggerService

  constructor(private appConfigService: AppConfigService<EnvConfig>) {
    this.auditLogPath = this.appConfigService.get('AUDIT_LOG_PATH')

    this.logger = AppLoggerService.createLogger('AuditService', {
      logDirectory: this.auditLogPath,
      enableConsole: true,
      enableFile: true,
      enableColors: true
    })

    SetupUtil.ensureDirectoryExists(this.auditLogPath)
  }

  async logActivity(auditLog: Partial<AuditLog>): Promise<void> {
    const log: AuditLog = {
      timestamp: new Date().toISOString(),
      userId: auditLog.userId || 'system',
      action: auditLog.action || 'UNKNOWN',
      resourceType: auditLog.resourceType,
      resourceId: auditLog.resourceId,
      details: auditLog.details,
      ipAddress: auditLog.ipAddress,
      userAgent: auditLog.userAgent,
      success: auditLog.success !== false
    }

    this.logger.audit('AUDIT_EVENT', log)
  }

  async logError(
    error: Error | string,
    context?: Partial<AuditLog>
  ): Promise<void> {
    this.logger.auditError('AUDIT_ERROR', error, {
      timestamp: new Date().toISOString(),
      ...context
    })
  }

  async logWarning(
    message: string,
    context?: Partial<AuditLog>
  ): Promise<void> {
    this.logger.auditWarning('AUDIT_WARNING', {
      timestamp: new Date().toISOString(),
      message,
      ...context
    })
  }

  async logDebug(message: string, context?: any): Promise<void> {
    this.logger.debug('AUDIT_DEBUG', {
      timestamp: new Date().toISOString(),
      message,
      ...context,
      logType: 'DEBUG'
    })
  }
}
