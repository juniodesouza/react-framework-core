import { FormControl } from '@/components/ui/form'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { ControllerRenderProps } from 'react-hook-form'
import { FieldRadio, ReferencesTypes } from '../../types'

interface InputRadioProps {
   field: FieldRadio
   props: ControllerRenderProps<
      { [x: string]: ReferencesTypes['radio'] | null },
      string
   >
   name: string
}

const InputRadio = ({ field, props, name }: InputRadioProps) => {
   const config = field.config
   const { onChange, value } = props

   const handleChange = (value: string) => {
      onChange(value === '' ? null : value)
   }

   const renderItems = () =>
      config.itens.map((item, idx) => {
         const id = `${name}-${idx}-${item.value}`
         return (
            <div key={idx} className="flex items-center gap-1">
               <RadioGroupItem
                  value={item.value.toString()}
                  id={id}
                  disabled={config.disabled}
                  data-testid={idx === 0 ? `form-input-${name}` : undefined}
               />
               <Label htmlFor={id} className="cursor-pointer font-normal">
                  {item.label}
               </Label>
            </div>
         )
      })

   return (
      <FormControl>
         <RadioGroup
            value={value ?? ''}
            onValueChange={handleChange}
            disabled={config.disabled}
            className="flex flex-wrap gap-4"
         >
            {renderItems()}
         </RadioGroup>
      </FormControl>
   )
}

InputRadio.displayName = 'InputRadio'

export { InputRadio }
