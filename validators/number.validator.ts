import { z } from 'zod'
import { NumberConfig } from '../types'

export const numberValidator = (config: NumberConfig) => {
   const schema = z
      .number()
      .nullable()
      .transform((val, ctx) => {
         if (val === null) {
            if (config.require) {
               ctx.addIssue({
                  code: z.ZodIssueCode.custom,
                  message: 'Este campo é obrigatório',
               })
               return z.NEVER
            } else {
               return null
            }
         }

         if (config.min && val < config.min) {
            ctx.addIssue({
               code: z.ZodIssueCode.custom,
               message: 'O valor deve ser no mínimo ' + config.min,
            })
            return z.NEVER
         }

         if (config.max && val > config.max) {
            ctx.addIssue({
               code: z.ZodIssueCode.custom,
               message: 'O valor deve ser no máximo ' + config.max,
            })
            return z.NEVER
         }

         return val
      })

   return schema
}
