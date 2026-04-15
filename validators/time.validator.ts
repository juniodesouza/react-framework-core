import { z } from 'zod'
import { TimeConfig } from '../types'

export const timeValidator = (config: TimeConfig) => {
   const schema = z
      .string()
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

         if (!/^$|^([01]\d|2[0-3]):[0-5]\d$/.test(val)) {
            ctx.addIssue({
               code: z.ZodIssueCode.custom,
               message: 'Horário inválido',
            })
            return z.NEVER
         }

         return val
      })

   return schema
}
