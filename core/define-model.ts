import { ModelConfig } from '../types'

export function defineModel<T extends ModelConfig>(model: T): T {
   return model
}
