/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery } from '@tanstack/react-query'
import { api } from '@/services/api.service'

export const useFetchById = <T = any>(
   route: string,
   id: string | undefined
) => {
   return useQuery<T>({
      queryKey: [route, id?.toString()],
      queryFn: async () => {
         const response = await api.get<T>(`${route}/${id}`)
         return response.data
      },
      enabled: !!id,
   })
}
