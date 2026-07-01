import { isValidPhoneNumber } from 'react-phone-number-input'
import { PhoneConfig } from '../types'
import { z } from 'zod'

export const phoneValidator = (config: PhoneConfig) => {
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
            }

            return null
         }

         if (!isValidPhoneNumber(val)) {
            ctx.addIssue({
               code: z.ZodIssueCode.custom,
               message: 'Telefone inválido',
            })
            return z.NEVER
         }

         return val
      })

   return schema
}
