import { api } from '@/services/api.service'
import { useState } from 'react'
import { UploadFileResponse } from '../types/upload-file-response'
import { handleApiError } from '../helpers/api-error-handler'

export const useUploadFile = (container: string) => {
   const [progress, setProgress] = useState<number | null>(null)
   const [isUploading, setIsUploading] = useState(false)

   const uploadFile = async (file: File): Promise<string | null> => {
      const formData = new FormData()
      formData.append('file', file)

      setIsUploading(true)

      try {
         const response = await api.post<UploadFileResponse>(
            `/storage/${container}/upload`,
            formData,
            {
               headers: {
                  'Content-Type': 'multipart/form-data',
               },
               onUploadProgress: (progressEvent) => {
                  const progress = Math.round(
                     (progressEvent.loaded * 100) / (progressEvent.total ?? 100)
                  )
                  setProgress(progress)
               },
            }
         )

         return response.data.filename
      } catch (error) {
         handleApiError(error)
         return null
      } finally {
         setIsUploading(false)
         setProgress(null)
      }
   }

   return { progress, uploadFile, isUploading }
}
