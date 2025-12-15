import { apiClient } from '@/lib/api.client'
import { API_ROUTES } from '@/constants'
import { FileMetadata, UploadResponse, UploadProgress } from '@/types'

class UploadService {
  async uploadFile(
    file: File,
    metadata?: FileMetadata,
    onProgress?: (progress: UploadProgress) => void
  ): Promise<UploadResponse> {
    const formData = new FormData()
    formData.append('file', file)

    if (metadata) {
      Object.entries(metadata).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, String(value))
        }
      })
    }

    const rawClient = apiClient.getRawClient()

    const response = await rawClient.post<UploadResponse>(
      `/${API_ROUTES.UPLOAD.BASE}`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total && onProgress) {
            const loaded = progressEvent.loaded
            const total = progressEvent.total
            const percentage = Math.round((loaded * 100) / total)

            onProgress({ loaded, total, percentage })
          }
        },
      }
    )

    return response.data
  }

  async getFileMetadata(fileId: string): Promise<any> {
    return apiClient.get(API_ROUTES.UPLOAD.GET_BY_ID(fileId))
  }

  async getUploadedFiles(): Promise<any[]> {
    return apiClient.get(`/${API_ROUTES.UPLOAD.BASE}`)
  }
}

export const uploadService = new UploadService()
