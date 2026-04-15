import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/services/api.service'

export const useDelete = (route: string) => {
   const queryClient = useQueryClient()

   return useMutation({
      mutationFn: async (id: string) => {
         return await api.delete(`${route}/${id}`)
      },
      onSuccess: (_, id) => {
         queryClient.invalidateQueries({
            queryKey: [route],
            refetchType: 'none',
         })
         queryClient.removeQueries({ queryKey: [route, id.toString()] })
      },
   })
}
