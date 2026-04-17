import { FormControl } from '@/components/ui/form'
import { ControllerRenderProps } from 'react-hook-form'
import { FieldTextarea } from '../../types'
import { Textarea } from '@/components/ui/textarea'
import { useCrudForm } from '../crud/crud-form.context'

interface InputTextareaProps {
   field: FieldTextarea
   props: ControllerRenderProps<{ [x: string]: string | null }, string>
   name: string
}

const InputTextarea = ({ field, props, name }: InputTextareaProps) => {
   const config = field.config
   const { onChange, value } = props

   const { language } = useCrudForm()

   const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newValue = e.target.value
      const getParsedNewValue = () => {
         if (config.inputType === 'multilanguage') {
            try {
               if (!newValue || newValue?.trim() === '') {
                  return null
               }
               return JSON.parse(newValue)[language] ?? null
            } catch {
               return newValue
            }
         } else {
            return newValue
         }
      }
      const parsedNewValue = getParsedNewValue()

      if (config.maxLength && parsedNewValue?.length > config.maxLength) {
         return
      }

      if (config.inputType != 'multilanguage') {
         return onChange(newValue.trim() === '' ? null : newValue)
      }

      let translations: Record<string, string | null> = {}

      try {
         if (value) {
            translations = JSON.parse(value)
         }
      } catch (error) {
         if (value) {
            translations = { [language]: value }
         }
      }

      const newTranslations: Record<string, string | null> = {
         ...translations,
         [language]: newValue.trim() === '' ? null : newValue,
      }

      onChange(JSON.stringify(newTranslations))
   }

   const getDisplayValue = () => {
      if (config.inputType != 'multilanguage') {
         return value ?? ''
      }

      try {
         const parsed = JSON.parse(value ?? '{}')
         return parsed[language] || ''
      } catch (e) {
         return ''
      }
   }

   return (
      <FormControl>
         <Textarea
            {...props}
            placeholder={field.config.placeholder}
            disabled={field.config.disabled}
            rows={config.rows ?? 2}
            className="resize-none"
            value={getDisplayValue()}
            onChange={handleChange}
            data-testid={`form-input-${name}`}
         />
      </FormControl>
   )
}

InputTextarea.displayName = 'InputTextarea'

export { InputTextarea }
