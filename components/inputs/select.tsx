import { FormControl } from '@/components/ui/form'
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
   SelectGroup,
   SelectLabel,
} from '@/components/ui/select'
import { ControllerRenderProps } from 'react-hook-form'
import { FieldSelect, ReferencesTypes } from '../../types'

interface InputSelectProps {
   field: FieldSelect
   props: ControllerRenderProps<
      { [x: string]: ReferencesTypes['select'] | null },
      string
   >
   name: string
}

const InputSelect = ({ field, props, name }: InputSelectProps) => {
   const config = field.config
   const { onChange, value } = props

   const handleChange = (value: string) => {
      onChange(value === '' ? null : value)
   }

   const renderItems = () => {
      if ('groups' in config && config.groups && config.groups.length > 0) {
         return config.groups.map((group, groupIndex) => (
            <SelectGroup key={groupIndex}>
               <SelectLabel className="text-xs font-normal text-muted-foreground">
                  {group.label}
               </SelectLabel>
               {group.items.map((item, itemIndex) => (
                  <SelectItem
                     value={item.value.toString()}
                     key={`${groupIndex}-${itemIndex}`}
                  >
                     {item.label}
                  </SelectItem>
               ))}
            </SelectGroup>
         ))
      }

      if ('itens' in config && config.itens && config.itens.length > 0) {
         return config.itens.map((item, idx) => (
            <SelectItem value={item.value.toString()} key={idx}>
               {item.label}
            </SelectItem>
         ))
      }

      console.warn('SelectConfig deve ter either "itens" ou "groups" definido')
      return null
   }

   return (
      <Select
         onValueChange={handleChange}
         value={value ?? ''}
         disabled={config.disabled}
      >
         <FormControl>
            <SelectTrigger data-testid={`form-input-${name}`}>
               <SelectValue placeholder={config.placeholder ?? 'Selecione'} />
            </SelectTrigger>
         </FormControl>
         <SelectContent>{renderItems()}</SelectContent>
      </Select>
   )
}

InputSelect.displayName = 'InputSelect'

export { InputSelect }
