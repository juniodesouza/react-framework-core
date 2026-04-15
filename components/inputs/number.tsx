import { FormControl } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { ControllerRenderProps } from 'react-hook-form'
import { FieldNumber } from '../../types'

interface InputNumberProps {
   field: FieldNumber
   props: ControllerRenderProps<{ [x: string]: number | null }, string>
   name: string
}

const InputNumber = ({ field, props, name }: InputNumberProps) => {
   const config = field.config
   const { onChange, value } = props

   const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = event.target.value
      if (/^\d*$/.test(newValue)) {
         onChange(newValue === '' ? null : Number(newValue))
      }
   }

   return (
      <div className="relative w-full">
         <FormControl>
            <Input
               {...props}
               type="text"
               inputMode="numeric"
               placeholder={config.placeholder}
               disabled={config.disabled}
               value={value?.toString() ?? ''}
               onChange={handleChange}
               maxLength={14}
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

InputNumber.displayName = 'InputNumber'

export { InputNumber }
