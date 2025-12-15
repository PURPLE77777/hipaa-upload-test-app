import { FILE_UPLOAD, MESSAGES } from '@/constants'
import { uploadService } from '@/services/uploadService'
import { FileMetadata, UploadedFile, UploadProgress } from '@/types'
import { useCallback, useState } from 'react'

export const useUpload = () => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [progress, setProgress] = useState<UploadProgress | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const validateFile = useCallback((file: File): string | null => {
    if (file.size > FILE_UPLOAD.MAX_SIZE) {
      return MESSAGES.ERROR.FILE_TOO_LARGE
    }

    const fileExtension = `.${file.name.split('.').pop()?.toLowerCase()}`
    if (
      !FILE_UPLOAD.ALLOWED_EXTENSIONS.includes(
        fileExtension
      )
    ) {
      return MESSAGES.ERROR.INVALID_FILE_TYPE
    }

    return null
  }, [])

  const uploadFile = useCallback(
    async (file: File, metadata?: FileMetadata) => {
      const validationError = validateFile(file)
      if (validationError) {
        setError(validationError)
        return
      }

      setIsUploading(true)
      setError(null)
      setSuccess(null)
      setProgress(null)

      try {
        const response = await uploadService.uploadFile(
          file,
          metadata,
          (uploadProgress) => {
            setProgress(uploadProgress)
          }
        )

        setUploadedFiles((prev) => [...prev, response.data])
        setSuccess(`File "${file.name}" uploaded successfully!`)
        setProgress(null)

        return response.data
      } catch (err: any) {
        const errorMessage = err.message || MESSAGES.ERROR.UPLOAD_FAILED
        setError(errorMessage)
      } finally {
        setIsUploading(false)
      }
    },
    [validateFile]
  )

  const clearMessages = useCallback(() => {
    setError(null)
    setSuccess(null)
  }, [])

  const resetUploadedFiles = useCallback(() => {
    setUploadedFiles([])
  }, [])

  return {
    uploadedFiles,
    isUploading,
    progress,
    error,
    success,
    uploadFile,
    clearMessages,
    resetUploadedFiles,
    validateFile,
  }
}

