export type EventHandler<T = unknown> = (data: T) => void

class Mediator {
   private events: Record<string, EventHandler[]> = {}

   subscribe<T>(event: string, handler: EventHandler<T>) {
      if (!this.events[event]) this.events[event] = []
      this.events[event].push(handler as EventHandler)
      return () => {
         this.events[event] = this.events[event].filter((h) => h !== handler)
         if (this.events[event].length === 0) {
            delete this.events[event]
         }
      }
   }

   publish<T>(event: string, data: T) {
      this.events[event]?.forEach((handler) => handler(data))
   }
}

export const mediator = new Mediator()
