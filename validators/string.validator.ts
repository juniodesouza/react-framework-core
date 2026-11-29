import { z } from 'zod'
import { StringConfig } from '../types'

export const stringValidator = (config: StringConfig) => {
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

         if (config.inputType == 'email') {
            if (
               !/^[a-zA-Z\u0400-\u04FF0-9._%+-]+@[a-zA-Z\u0400-\u04FF0-9.-]+\.[a-zA-Z]{2,}$/.test(
                  val
               )
            ) {
               ctx.addIssue({
                  code: z.ZodIssueCode.custom,
                  message: 'E-mail inválido',
               })
               return z.NEVER
            }
         }

         if (config.inputType == 'cnpj') {
            if (
               !/^[A-Za-z0-9]{2}\.[A-Za-z0-9]{3}\.[A-Za-z0-9]{3}\/[A-Za-z0-9]{4}-\d{2}$/.test(
                  val
               ) ||
               !isValidCnpj(val)
            ) {
               ctx.addIssue({
                  code: z.ZodIssueCode.custom,
                  message: 'CNPJ inválido',
               })
               return z.NEVER
            }
         }

         if (config.inputType == 'cpf') {
            if (!/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(val) || !isValidCpf(val)) {
               ctx.addIssue({
                  code: z.ZodIssueCode.custom,
                  message: 'CPF inválido',
               })
               return z.NEVER
            }
         }

         if (config.inputType == 'document') {
            const isCpf = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(val) && isValidCpf(val)
            const isCnpj =
               /^[A-Za-z0-9]{2}\.[A-Za-z0-9]{3}\.[A-Za-z0-9]{3}\/[A-Za-z0-9]{4}-\d{2}$/.test(val) &&
               isValidCnpj(val)

            if (!isCpf && !isCnpj) {
               ctx.addIssue({
                  code: z.ZodIssueCode.custom,
                  message: 'Documento inválido',
               })
               return z.NEVER
            }
         }

         if (config.inputType == 'phone') {
            if (!/^\(\d{2}\) \d{4,5}-\d{4}$/.test(val)) {
               ctx.addIssue({
                  code: z.ZodIssueCode.custom,
                  message: 'Telefone inválido',
               })
               return z.NEVER
            }
         }

         if (config.inputType == 'cep') {
            if (!/^\d{5}-\d{3}$/.test(val)) {
               ctx.addIssue({
                  code: z.ZodIssueCode.custom,
                  message: 'CEP inválido',
               })
               return z.NEVER
            }
         }

         if (config.inputType == 'custom') {
            const pattern = config.mask
               .split('')
               .map((char) => {
                  if (char === '9') return '[0-9]'
                  if (char === 'a') return '[a-zA-Z]'
                  if (char === '*') return '[0-9a-zA-Z]'
                  return `\\${char}`
               })
               .join('')

            if (!new RegExp(`^${pattern}$`).test(val)) {
               ctx.addIssue({
                  code: z.ZodIssueCode.custom,
                  message: 'Campo inválido',
               })
               return z.NEVER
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

         if (config.inputType == 'url') {
            const urlPattern =
               /^(https?:\/\/)?(www\.)?[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/i
            if (!urlPattern.test(val)) {
               ctx.addIssue({
                  code: z.ZodIssueCode.custom,
                  message: 'URL inválida',
               })
               return z.NEVER
            }
         }

         return val
      })

   return schema
}

export function isValidCpf(cpf: string): boolean {
   if (!cpf) return false

   cpf = cpf.replace(/\D/g, '')

   if (cpf.length !== 11) return false
   if (/^(\d)\1+$/.test(cpf)) return false

   const calcDigit = (base: string, factor: number) => {
      let total = 0

      for (let i = 0; i < base.length; i++) {
         total += Number(base[i]) * factor--
      }

      const rest = (total * 10) % 11
      return rest === 10 ? 0 : rest
   }

   const digit1 = calcDigit(cpf.slice(0, 9), 10)
   const digit2 = calcDigit(cpf.slice(0, 9) + digit1, 11)

   return cpf === cpf.slice(0, 9) + digit1 + digit2
}

export function isValidCnpj(cnpj: string): boolean {
   if (!cnpj) return false

   cnpj = cnpj.replace(/[^0-9A-Za-z]/g, '').toUpperCase()

   if (!/^[A-Z0-9]{12}\d{2}$/.test(cnpj)) return false
   if (/^(.)\1{13}$/.test(cnpj)) return false

   const calcDigit = (base: string, weights: number[]) => {
      const sum = base
         .split('')
         .reduce((acc, char, i) => acc + (char.charCodeAt(0) - 48) * weights[i], 0)

      const rest = sum % 11
      return rest < 2 ? 0 : 11 - rest
   }

   const weights1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
   const weights2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]

   const digit1 = calcDigit(cnpj.slice(0, 12), weights1)
   const digit2 = calcDigit(cnpj.slice(0, 12) + digit1, weights2)

   return cnpj === cnpj.slice(0, 12) + String(digit1) + String(digit2)
}
