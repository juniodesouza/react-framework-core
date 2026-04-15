/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery } from '@tanstack/react-query'
import { api } from '@/services/api.service'

export const useFetch = (
   route: string,
   params: any,
   enabled: boolean = true
) => {
   return useQuery({
      queryKey: [route, params],
      queryFn: async () => {
         const response = await api.get(route, params)
         return response.data
      },
      enabled,
   })
}
