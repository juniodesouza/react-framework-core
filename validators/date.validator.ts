import { z } from 'zod'
import { DateConfig } from '../types'

export const dateValidator = (config: DateConfig) => {
   const schema = z
      .date()
      .nullable()
      .transform((val, ctx) => {
         if (val == null) {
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

         if (config.minDate && val < config.minDate) {
            ctx.addIssue({
               code: z.ZodIssueCode.custom,
               message: `Data menor que a permitida`,
            })
            return z.NEVER
         }

         if (config.maxDate && val > config.maxDate) {
            ctx.addIssue({
               code: z.ZodIssueCode.custom,
               message: `Data maior que a permitida`,
            })
            return z.NEVER
         }

         return val
      })

   return schema
}
