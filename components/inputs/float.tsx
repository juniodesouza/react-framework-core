import { FormControl } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { ControllerRenderProps } from 'react-hook-form'
import { FieldFloat } from '../../types'
import { useEffect, useRef, useState } from 'react'

interface InputFloatProps {
   field: FieldFloat
   props: ControllerRenderProps<{ [x: string]: number | null }, string>
   name: string
}

const InputFloat = ({ field, props, name }: InputFloatProps) => {
   const config = field.config
   const { onChange, value } = props
   const { decimalPlaces } = config

   const inputRef = useRef<boolean>(false)
   const [inputValue, setInputValue] = useState<string>('')

   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value.replace('.', ',')

      if (newValue == '') {
         return onChange(null)
      }

      const regex = new RegExp(`^\\d*,?\\d{0,${decimalPlaces || 2}}$`)

      if (regex.test(newValue)) {
         inputRef.current = true
         setInputValue(newValue ?? '')
         onChange(Number(newValue.replace(',', '.')))
      }
   }

   useEffect(() => {
      if (!inputRef.current) {
         if (value === null) {
            setInputValue('')
         } else {
            setInputValue(value.toFixed(decimalPlaces).replace('.', ','))
         }
      }
      inputRef.current = false
   }, [value, decimalPlaces])

   return (
      <div className="relative w-full">
         <FormControl>
            <Input
               {...props}
               type="text"
               inputMode="decimal"
               placeholder={config.placeholder}
               disabled={config.disabled}
               value={inputValue}
               onChange={handleChange}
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

InputFloat.displayName = 'InputFloat'

export { InputFloat }
