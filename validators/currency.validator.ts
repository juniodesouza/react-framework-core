import { z } from 'zod'
import { CurrencyConfig } from '../types'

export const currencyValidator = (config: CurrencyConfig) => {
   const schema = z
      .number()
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

         return val
      })

   return schema
}
