import { useQuery } from '@tanstack/react-query'
import { api } from '@/services/api.service'

export const useFetchById = <T = unknown>(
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
