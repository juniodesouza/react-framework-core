import { FormControl } from '@/components/ui/form'
import { PhoneInput } from '@/components/ui/phone-input'
import { ControllerRenderProps } from 'react-hook-form'
import { FieldPhone } from '../../types'
import ptBR from 'react-phone-number-input/locale/pt-BR'
import { formatPhoneNumber, parsePhoneNumber } from 'react-phone-number-input'

interface InputPhoneProps {
   field: FieldPhone
   props: ControllerRenderProps<{ [x: string]: string | null }, string>
   name: string
}

const InputPhone = ({ field, props, name }: InputPhoneProps) => {
   const config = field.config
   const { onChange, value } = props

   const handleChange = (value: string) => {
      if (!value || value.trim() === '') {
         return onChange(null)
      }

      const parsed = parsePhoneNumber(value)
      if (!parsed) return

      const phoneNumber = `+${parsed.countryCallingCode} ${formatPhoneNumber(value)}`

      onChange(phoneNumber)
   }

   const getComponentValue = () => {
      if (!value) return ''

      const phoneNumberRaw = value.replace(/[^\d+]/g, '')

      return phoneNumberRaw
   }

   return (
      <FormControl>
         <PhoneInput
            inputMode="numeric"
            maxLength={15}
            labels={ptBR}
            value={getComponentValue()}
            onChange={handleChange}
            international={false}
            defaultCountry="BR"
            placeholder={config.placeholder}
            disabled={config.disabled}
            data-testid={`form-input-${name}`}
         />
      </FormControl>
   )
}

InputPhone.displayName = 'InputPhone'

export { InputPhone }
