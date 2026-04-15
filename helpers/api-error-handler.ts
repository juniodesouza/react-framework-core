import { projectApiErrorCodes } from '@/config/api-error-codes'
import { toast } from '@/hooks/use-toast'
import { AxiosError } from 'axios'
import { apiErrorCodes as fwApiErrorCodes, apiErrorMessages } from './constants'

const apiErrorCodes = { ...fwApiErrorCodes, ...projectApiErrorCodes }

export function handleApiError(error: unknown) {
   if (error instanceof AxiosError) {
      const statusOrCode =
         error.code === 'ERR_NETWORK' ? 'ERR_NETWORK' : error.response?.status

      const apiErrorCode = error.response?.data?.code
      const errorCodeData = apiErrorCode ? apiErrorCodes[apiErrorCode] : null

      const title = errorCodeData
         ? errorCodeData.title
         : apiErrorMessages[statusOrCode || 'default']

      const description = errorCodeData
         ? errorCodeData.description
         : error.response?.data?.message ||
           'Ocorreu um problema ao se conectar com o servidor.'

      toast({
         title,
         description,
         variant: 'danger',
      })

      console.log(error)
   } else {
      toast({
         title: 'Erro inesperado',
         description: 'Algo deu errado. Tente novamente mais tarde.',
         variant: 'danger',
      })
   }
}
