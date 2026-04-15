import { z } from 'zod'
import { BooleanConfig } from '../types'

export const booleanValidator = (config: BooleanConfig) => {
   const schema = z.boolean().default(config.default)

   return schema
}
