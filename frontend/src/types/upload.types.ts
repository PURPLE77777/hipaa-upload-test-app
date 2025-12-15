export interface FileMetadata {
  description?: string
  patientId?: string
  uploadedFrom?: string
  [key: string]: any
}

export interface UploadedFile {
  fileId: string
  originalName: string
  encryptedName: string
  size: number
  mimeType: string
  checksum: string
  uploadedBy: string
  uploadedAt: string
  metadata?: FileMetadata
}

export interface UploadResponse {
  success: boolean
  data: UploadedFile
  message: string
}

export interface UploadProgress {
  loaded: number
  total: number
  percentage: number
}

