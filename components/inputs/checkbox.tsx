import { Checkbox } from '@/components/ui/checkbox'
import { FormControl } from '@/components/ui/form'
import { Label } from '@/components/ui/label'
import { ControllerRenderProps } from 'react-hook-form'
import { FieldCheckbox, ReferencesTypes } from '../../types'

interface InputCheckboxProps {
   field: FieldCheckbox
   props: ControllerRenderProps<
      { [x: string]: ReferencesTypes['checkbox'] | null },
      string
   >
   name: string
}

const InputCheckbox = ({ field, props, name }: InputCheckboxProps) => {
   const config = field.config
   const { onChange, value } = props
   const current = value ?? []

   const handleCheckedChange = (itemValue: string, checked: boolean) => {
      const next = checked
         ? [...current, itemValue]
         : current.filter((v) => v !== itemValue)
      onChange(next.length ? next : null)
   }

   const renderItems = () =>
      config.itens.map((item, idx) => {
         const id = `${name}-${idx}-${item.value}`
         return (
            <div key={idx} className="flex items-center gap-1">
               <Checkbox
                  id={id}
                  checked={current.includes(item.value)}
                  onCheckedChange={(checked) =>
                     handleCheckedChange(item.value, checked === true)
                  }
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
      <FormControl
         className={config.listStyle === 'vertical' ? 'flex flex-col pt-2' : ''}
      >
         <div className="flex flex-wrap gap-4">{renderItems()}</div>
      </FormControl>
   )
}

InputCheckbox.displayName = 'InputCheckbox'

export { InputCheckbox }
