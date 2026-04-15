import { FormControl } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { ControllerRenderProps } from 'react-hook-form'
import { FieldString } from '../../types'
import { useCrudForm } from '../crud/crud-form.context'
import { mask } from 'remask'

interface InputStringProps {
   field: FieldString
   props: ControllerRenderProps<{ [x: string]: string | null }, string>
   name: string
}

const masks = {
   cnpj: '99.999.999/9999-99',
   cpf: '999.999.999-99',
   phone: '(99) 99999-9999',
   phoneFixed: '(99) 9999-9999',
   cep: '99999-999',
   document: '',
   custom: '',
}

const InputString = ({ field, props, name }: InputStringProps) => {
   const config = field.config
   const { onChange, value } = props

   const { language } = useCrudForm()

   const isFieldMasked =
      config.inputType &&
      ['cnpj', 'cpf', 'phone', 'cep', 'document', 'custom'].includes(
         config.inputType
      )

   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value

      if (isFieldMasked) {
         let _mask = masks[config.inputType as keyof typeof masks]

         if (config.inputType == 'document') {
            if (newValue.length > 14) {
               _mask = masks.cnpj
            } else {
               _mask = masks.cpf
            }
         }

         if (config.inputType == 'phone') {
            if (newValue.length > 14) {
               _mask = masks.phone
            } else {
               _mask = masks.phoneFixed
            }
         }

         if (config.inputType == 'custom') {
            _mask = config.mask
         }

         const maskedValue = mask(newValue, _mask)

         return onChange(
            maskedValue.trim() === '' ? null : maskedValue.toUpperCase()
         )
      }

      if (config.maxLength && newValue.length > config.maxLength) {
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

   if (isFieldMasked) {
      return (
         <FormControl>
            <Input
               {...props}
               type="text"
               inputMode="numeric"
               placeholder={config.placeholder}
               disabled={config.disabled}
               onChange={handleChange}
               value={value ?? ''}
               data-testid={`form-input-${name}`}
            />
         </FormControl>
      )
   }

   // Default
   return (
      <div className="relative w-full">
         <FormControl>
            <Input
               {...props}
               type="text"
               inputMode={config.inputType == 'email' ? 'email' : 'text'}
               placeholder={config.placeholder}
               disabled={config.disabled}
               onChange={handleChange}
               value={getDisplayValue()}
               className={config.suffix ? 'pr-10' : ''}
               data-testid={`form-input-${name}`}
            />
         </FormControl>
         {config.suffix && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
               {config.suffix}
            </span>
         )}
      </div>
   )
}

InputString.displayName = 'InputString'

export { InputString }
