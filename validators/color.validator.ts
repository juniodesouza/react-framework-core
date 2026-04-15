import { ColorConfig } from '../types'
import { z } from 'zod'

export const colorValidator = (config: ColorConfig) => {
   // Validação básica de cor (hex, rgb, rgba, hsl, hsla)
   const colorRegex =
      /^(#([0-9A-Fa-f]{3}){1,2}|rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)|rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*[\d.]+\s*\)|hsl\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*\)|hsla\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*,\s*[\d.]+\s*\))$/

   if (config.require) {
      return z
         .string()
         .min(1, 'Campo obrigatório')
         .regex(colorRegex, 'Formato de cor inválido')
   } else {
      return z
         .string()
         .optional()
         .refine(
            (val) => !val || colorRegex.test(val),
            'Formato de cor inválido'
         )
   }
}
