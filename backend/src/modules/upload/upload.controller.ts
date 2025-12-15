import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors
} from '@nestjs/common'
import { FileInterceptor } from '@nestjs/platform-express'
import { Request } from 'express'
import { API_ROUTES, AUDIT, MESSAGES, UserRole } from '../../shared/constants'
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard'
import { RolesGuard } from '../../shared/guards/roles.guard'
import { AuditService } from '../audit/audit.service'
import { Roles } from '../auth/decorators/roles.decorator'
import { RequestUser } from '../auth/interfaces/jwt-payload.interface'
import { UploadService } from './upload.service'

@Controller(API_ROUTES.UPLOAD.BASE)
@UseGuards(JwtAuthGuard, RolesGuard)
export class UploadController {
  constructor(
    private readonly uploadService: UploadService,
    private readonly auditService: AuditService
  ) {}

  @Post()
  @Roles(UserRole.ADMIN, UserRole.USER)
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Body() metadata: any,
    @Req() req: Request & { user: RequestUser }
  ) {
    try {
      const result = await this.uploadService.uploadFile(
        file,
        req.user.userId,
        metadata
      )

      await this.auditService.logActivity({
        userId: req.user.userId,
        action: AUDIT.ACTIONS.FILE_UPLOAD,
        resourceType: AUDIT.RESOURCE_TYPES.FILE,
        resourceId: result.fileId,
        details: {
          fileName: result.originalName,
          fileSize: result.size,
          mimeType: result.mimeType
        },
        ipAddress: req.ip,
        userAgent: req.headers['user-agent']
      })

      return {
        success: true,
        data: result,
        message: MESSAGES.SUCCESS.FILE_UPLOADED
      }
    } catch (error) {
      await this.auditService.logActivity({
        userId: req.user.userId,
        action: AUDIT.ACTIONS.FILE_UPLOAD_FAILED,
        resourceType: AUDIT.RESOURCE_TYPES.FILE,
        details: {
          error: error.message,
          fileName: file?.originalname
        },
        userAgent: req.headers['user-agent']
      })

      throw error
    }
  }

  @Get(':fileId')
  async getFileMetadata(
    @Param('fileId') fileId: string,
    @Req() req: Request & { user: RequestUser }
  ) {
    await this.auditService.logActivity({
      userId: req.user.userId,
      action: AUDIT.ACTIONS.FILE_ACCESS,
      resourceType: AUDIT.RESOURCE_TYPES.FILE,
      resourceId: fileId,
      userAgent: req.headers['user-agent']
    })

    return this.uploadService.getFileMetadata(fileId)
  }
}
