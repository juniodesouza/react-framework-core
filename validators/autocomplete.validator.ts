import { z } from 'zod'
import { AutocompleteConfig } from '../types'

export const autocompleteValidator = (config: AutocompleteConfig) => {
   const schema = z
      .object({
         id: z.union([z.number(), z.string()]),
         label: z.string(),
      })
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

         return val.id
      })

   return schema
}
