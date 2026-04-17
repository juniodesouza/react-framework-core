import { useQuery } from '@tanstack/react-query'
import { CepService } from '../services/cep.service'

export const useFetchCep = (cep: string, enabled?: boolean) => {
   return useQuery({
      queryKey: [cep],
      queryFn: async () => {
         const cleanCep = cep.replace(/\D/g, '')
         return CepService.getCepInfo(cleanCep)
      },
      enabled: !!cep && cep.replace(/\D/g, '').length === 8 && enabled,
   })
}
