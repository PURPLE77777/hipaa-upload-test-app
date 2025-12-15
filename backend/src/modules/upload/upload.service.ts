import { BadRequestException, Injectable } from '@nestjs/common'
import * as crypto from 'crypto'
import { randomUUID } from 'crypto'
import * as fs from 'fs'
import * as path from 'path'
import { SetupUtil } from '../../shared'
import { MESSAGES, SECURITY } from '../../shared/constants'
import { AppConfigService } from '../app-config/app-config.service'
import { EnvConfig } from '../app-config/schemas'
import { AppLoggerService } from '../app-logger/app-logger.service'

@Injectable()
export class UploadService {
  private readonly uploadPath: string
  private readonly maxFileSize: number
  private readonly allowedFileTypes: string[]
  private readonly logger: AppLoggerService

  constructor(
    private appConfigService: AppConfigService<EnvConfig>,
    logger: AppLoggerService
  ) {
    this.uploadPath = this.appConfigService.get('UPLOAD_PATH')
    this.maxFileSize = this.appConfigService.get('MAX_FILE_SIZE')
    this.allowedFileTypes = this.appConfigService.get('ALLOWED_FILE_TYPES')

    this.logger = logger
    this.logger.setContext('UploadService')

    SetupUtil.ensureDirectoryExists(this.uploadPath)
    this.logger.info(`Upload directory initialized at: ${this.uploadPath}`)
  }

  async uploadFile(
    file: Express.Multer.File,
    userId: string,
    metadata?: any
  ): Promise<any> {
    this.logger.info(`Upload request received from user: ${userId}`)

    try {
      this.validateFile(file)
      this.logger.debug(`File validation passed: ${file.originalname}`)

      const fileExtension = path.extname(file.originalname)
      const uniqueId = randomUUID()
      const encryptedFileName = `${uniqueId}${fileExtension}.enc`
      const filePath = path.join(this.uploadPath, encryptedFileName)

      const encryptedContent = this.encryptData(file.buffer)
      this.logger.debug(`File encrypted: ${encryptedFileName}`)

      fs.writeFileSync(filePath, encryptedContent)
      this.logger.info(`File saved successfully: ${encryptedFileName}`)

      const checksum = crypto
        .createHash('sha256')
        .update(file.buffer)
        .digest('hex')

      const result = {
        fileId: uniqueId,
        originalName: file.originalname,
        encryptedName: encryptedFileName,
        size: file.size,
        mimeType: file.mimetype,
        checksum,
        uploadedBy: userId,
        uploadedAt: new Date().toISOString(),
        metadata
      }

      this.logger.info(
        `Upload completed successfully for user ${userId}: ${file.originalname}`
      )

      return result
    } catch (error) {
      this.logger.error(
        `Upload failed for user ${userId}: ${error.message}`,
        error.stack
      )

      throw error
    }
  }

  private validateFile(file: Express.Multer.File): void {
    if (!file) {
      this.logger.warn('Upload attempt with no file')
      throw new BadRequestException(MESSAGES.ERROR.NO_FILE)
    }

    if (file.size > this.maxFileSize) {
      this.logger.warn(
        `File size validation failed: ${file.size} bytes (max: ${this.maxFileSize})`
      )
      throw new BadRequestException(
        `${MESSAGES.ERROR.FILE_TOO_LARGE} of ${this.maxFileSize} bytes`
      )
    }

    const fileExtension = path.extname(file.originalname).toLowerCase()
    if (!this.allowedFileTypes.includes(fileExtension)) {
      this.logger.warn(
        `Invalid file type: ${fileExtension} (allowed: ${this.allowedFileTypes.join(', ')})`
      )
      throw new BadRequestException(
        `${MESSAGES.ERROR.INVALID_FILE_TYPE}. Allowed types: ${this.allowedFileTypes.join(', ')}`
      )
    }
  }

  private encryptData(data: Buffer): Buffer {
    const key = this.getEncryptionKey()
    const iv = crypto.randomBytes(SECURITY.ENCRYPTION.IV_LENGTH)

    const cipher = crypto.createCipheriv(SECURITY.ENCRYPTION.ALGORITHM, key, iv)
    const encrypted = Buffer.concat([cipher.update(data), cipher.final()])

    return Buffer.concat([iv, encrypted])
  }

  private getEncryptionKey(): Buffer {
    const keyString = this.appConfigService.get('ENCRYPTION_KEY')

    return crypto.createHash('sha256').update(keyString).digest()
  }

  async getFileMetadata(fileId: string): Promise<any> {
    this.logger.debug(`Retrieving metadata for file: ${fileId}`)

    try {
      const files = fs.readdirSync(this.uploadPath)
      const file = files.find(f => f.startsWith(fileId))

      if (!file) {
        this.logger.warn(`File not found: ${fileId}`)
        throw new BadRequestException(MESSAGES.ERROR.FILE_NOT_FOUND)
      }

      const filePath = path.join(this.uploadPath, file)
      const stats = fs.statSync(filePath)

      const metadata = {
        fileId,
        encryptedName: file,
        size: stats.size,
        createdAt: stats.birthtime
      }

      this.logger.info(`File metadata retrieved: ${fileId}`)

      return metadata
    } catch (error) {
      this.logger.error(
        `Failed to retrieve metadata for file ${fileId}: ${error.message}`,
        error.stack
      )

      throw error
    }
  }
}
