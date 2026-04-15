import { useEffect } from 'react'
import { mediator } from '@/lib/fw/services/mediator.service'

export function useMediator<T>(event: string, handler: (data: T) => void) {
   useEffect(() => {
      const unsubscribe = mediator.subscribe(event, handler)
      return unsubscribe
   }, [event, handler])
}
