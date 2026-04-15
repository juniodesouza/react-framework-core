import { FormControl } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { ControllerRenderProps } from 'react-hook-form'
import { FieldTime } from '../../types'
import { Clock } from 'lucide-react'
import { mask } from 'remask'

interface InputTimeProps {
   field: FieldTime
   props: ControllerRenderProps<{ [x: string]: string | null }, string>
   name: string
}

const InputTime = ({ field, props, name }: InputTimeProps) => {
   const config = field.config
   const { onChange, value } = props

   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value

      if (newValue == '') {
         return onChange(null)
      }

      const maskedValue = mask(newValue, '99:99')

      return onChange(maskedValue)
   }

   return (
      <div className="relative">
         <FormControl>
            <Input
               {...props}
               type="text"
               inputMode="numeric"
               className="pr-8"
               placeholder={config.placeholder}
               disabled={config.disabled}
               value={value ?? ''}
               onChange={handleChange}
               data-testid={`form-input-${name}`}
            />
         </FormControl>
         <Clock className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
      </div>
   )
}

InputTime.displayName = 'InputTime'

export { InputTime }
