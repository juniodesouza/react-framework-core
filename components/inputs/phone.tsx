import { FormControl } from '@/components/ui/form'
import { PhoneInput } from '@/components/ui/phone-input'
import { ControllerRenderProps } from 'react-hook-form'
import { useMemo, useState } from 'react'
import { FieldPhone } from '../../types'
import ptBR from 'react-phone-number-input/locale/pt-BR'
import type { Country } from 'react-phone-number-input'
import { parsePhoneNumber } from 'react-phone-number-input'
import { getExampleNumber } from 'libphonenumber-js'
import examples from 'libphonenumber-js/mobile/examples'

interface InputPhoneProps {
   field: FieldPhone
   props: ControllerRenderProps<{ [x: string]: string | null }, string>
   name: string
}

const InputPhone = ({ field, props, name }: InputPhoneProps) => {
   const config = field.config
   const { onChange, value } = props
   const [selectedCountry, setSelectedCountry] = useState<Country>('BR')

   const handleChange = (value: string) => {
      if (!value || value.trim() === '') {
         return onChange(null)
      }

      const parsed = parsePhoneNumber(value)
      if (!parsed) return

      onChange(parsed.formatInternational())
   }

   const getComponentValue = () => {
      if (!value) return ''

      const parsed = parsePhoneNumber(value)

      if (parsed) return parsed.number

      const phoneNumberRaw = value.replace(/[^\d+]/g, '')

      return phoneNumberRaw
   }

   const maxLength = useMemo(() => {
      const currentCountry =
         parsePhoneNumber(value ?? '')?.country ?? selectedCountry

      const exampleNumber = getExampleNumber(currentCountry, examples)

      return exampleNumber?.formatInternational().length ?? 20
   }, [selectedCountry, value])

   return (
      <FormControl>
         <PhoneInput
            inputMode="numeric"
            maxLength={maxLength}
            labels={ptBR}
            value={getComponentValue()}
            onChange={handleChange}
            onCountryChange={(country) => {
               if (country) setSelectedCountry(country)
            }}
            defaultCountry="BR"
            international
            countryCallingCodeEditable={false}
            placeholder={config.placeholder}
            disabled={config.disabled}
            data-testid={`form-input-${name}`}
         />
      </FormControl>
   )
}

InputPhone.displayName = 'InputPhone'

export { InputPhone }
