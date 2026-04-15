import { FormControl } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { ControllerRenderProps } from 'react-hook-form'
import { FieldCurrency } from '../../types'
import { useEffect, useState } from 'react'
import { formatCurrency } from '@/lib/utils'

interface InputCurrencyProps {
   field: FieldCurrency
   props: ControllerRenderProps<{ [x: string]: number | null }, string>
   name: string
}

const InputCurrency = ({ field, props, name }: InputCurrencyProps) => {
   const config = field.config
   const { onChange, value } = props

   const [inputValue, setInputValue] = useState<string>('')

   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value.replace(/\D/g, '')

      if (newValue == '' || Number(newValue) == 0) {
         return onChange(null)
      }

      const regex = new RegExp(`^\\d*,?\\d{0,2}$`)

      if (regex.test(newValue)) {
         onChange(Number(newValue))
      }
   }

   useEffect(() => {
      if (value === null) {
         setInputValue('')
      } else {
         const formattedValue = formatCurrency(value, false)

         setInputValue(formattedValue)
      }
   }, [value])

   return (
      <div className="relative">
         <span className="absolute left-3 top-2 text-sm text-muted-foreground">
            {config.prefix || 'R$'}
         </span>
         <FormControl>
            <Input
               {...props}
               type="text"
               maxLength={14}
               inputMode="numeric"
               className="pl-8"
               placeholder={config.placeholder}
               disabled={config.disabled}
               value={inputValue}
               onChange={handleChange}
               data-testid={`form-input-${name}`}
            />
         </FormControl>
      </div>
   )
}

InputCurrency.displayName = 'InputCurrency'

export { InputCurrency }
