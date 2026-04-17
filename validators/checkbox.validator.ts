import { z } from 'zod'
import { CheckboxConfig } from '../types'

export const checkboxValidator = (config: CheckboxConfig) => {
   const schema = z
      .array(z.string())
      .nullable()
      .transform((val, ctx) => {
         const arr = val ?? []
         if (arr.length === 0) {
            if (config.require) {
               ctx.addIssue({
                  code: z.ZodIssueCode.custom,
                  message: 'Este campo é obrigatório',
               })
               return z.NEVER
            }
            return null
         }
         return arr
      })

   return schema
}
