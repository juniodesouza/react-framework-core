import { z } from 'zod'
import { TextEditorConfig } from '../types'

export const texteditorValidator = (config: TextEditorConfig) => {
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

         if (config.inputType == 'multilanguage' && config.require) {
            let translations: Record<string, string | null> = {}

            try {
               translations = JSON.parse(val ?? '{}')
            } catch (error) {
               translations = {}
            }

            if (Object.keys(translations).length === 0) {
               ctx.addIssue({
                  code: z.ZodIssueCode.custom,
                  message: 'Este campo é obrigatório',
               })
               return z.NEVER
            }

            if (!translations['pt']) {
               ctx.addIssue({
                  code: z.ZodIssueCode.custom,
                  message: `O idioma português é obrigatório`,
               })
               return z.NEVER
            }
         }

         return val
      })

   return schema
}
