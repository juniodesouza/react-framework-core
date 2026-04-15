import { z } from 'zod'
import { PasswordConfig } from '../types'

export const passwordValidator = (config: PasswordConfig) => {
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

         if (config.criteria) {
            config.criteria.map((item) => {
               if (!item.reg.test(val)) {
                  ctx.addIssue({
                     code: z.ZodIssueCode.custom,
                     message: `A senha deve conter: ${item.label}`,
                  })
                  return z.NEVER
               }
            })
         }

         return val
      })

   return schema
}
