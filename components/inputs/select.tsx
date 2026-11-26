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

// Radix Select não aceita value vazio em SelectItem
const NONE_VALUE = '__none__'

interface InputSelectProps {
   field: FieldSelect
   props: ControllerRenderProps<{ [x: string]: ReferencesTypes['select'] | null }, string>
   name: string
}

const InputSelect = ({ field, props, name }: InputSelectProps) => {
   const config = field.config
   const { onChange, value } = props

   const handleChange = (value: string) => {
      onChange(value === '' || value === NONE_VALUE ? null : value)
   }

   const renderItems = () => {
      if ('groups' in config && config.groups && config.groups.length > 0) {
         return config.groups.map((group, groupIndex) => (
            <SelectGroup key={groupIndex}>
               <SelectLabel className="text-xs font-normal text-muted-foreground">
                  {group.label}
               </SelectLabel>
               {group.items.map((item, itemIndex) => (
                  <SelectItem value={item.value.toString()} key={`${groupIndex}-${itemIndex}`}>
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
      <Select onValueChange={handleChange} value={value ?? ''} disabled={config.disabled}>
         <FormControl>
            <SelectTrigger data-testid={`form-input-${name}`}>
               <SelectValue
                  placeholder={config.disabled ? undefined : (config.placeholder ?? 'Selecione')}
               />
            </SelectTrigger>
         </FormControl>
         <SelectContent>
            {!config.require && <SelectItem value={NONE_VALUE}>--- Nenhum ---</SelectItem>}
            {renderItems()}
         </SelectContent>
      </Select>
   )
}

InputSelect.displayName = 'InputSelect'

export { InputSelect }
