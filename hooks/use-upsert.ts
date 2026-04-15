/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/services/api.service'

export const useUpsert = (route: string, id?: string | undefined) => {
   const queryClient = useQueryClient()

   return useMutation({
      mutationFn: async (data: Record<string, any>) => {
         const response = id
            ? await api.patch(`${route}/${id}`, data)
            : await api.post(route, data)
         return response.data
      },
      onSuccess: () => {
         queryClient.invalidateQueries({
            queryKey: [route],
            refetchType: 'none',
         })
      },
   })
}
