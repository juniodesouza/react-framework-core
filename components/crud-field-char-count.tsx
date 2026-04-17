import { ConfigTypes } from '../types'
import { Language } from './language-selector'

interface CrudFieldCharCountProps {
   value: string | null
   config: ConfigTypes
   language: Language
}

export function CrudFieldCharCount({
   value,
   config,
   language,
}: CrudFieldCharCountProps) {
   if (!('charCount' in config) || !config.charCount) {
      return null
   }

   const parsedValue = getParsedValueForCharCount(value, config, language)
   const maxLength = 'maxLength' in config ? config.maxLength : undefined

   return (
      <span className="text-[0.8rem] text-muted-foreground">
         {maxLength
            ? `${Math.max(
                 0,
                 maxLength - (parsedValue?.length || 0)
              )} caracteres restantes`
            : `${value?.length || 0} caracteres`}
      </span>
   )
}

function getParsedValueForCharCount(
   newValue: string | null,
   config: ConfigTypes,
   language: Language
): string | null {
   if ('inputType' in config && config.inputType === 'multilanguage') {
      try {
         if (!newValue || newValue?.trim() === '') {
            return null
         }
         return JSON.parse(newValue)[language] ?? null
      } catch {
         return newValue
      }
   }
   return newValue
}
