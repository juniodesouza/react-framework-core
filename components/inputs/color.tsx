import { FormControl } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { ControllerRenderProps } from 'react-hook-form'
import { FieldColor } from '../../types'
import {
   ColorPicker,
   ColorPickerSelection,
   ColorPickerEyeDropper,
   ColorPickerHue,
   rgbToHex,
} from '@/components/ui/color-picker'
import {
   Popover,
   PopoverContent,
   PopoverTrigger,
} from '@/components/ui/popover'
import { useEffect, useState } from 'react'
import { ColorLike } from 'color'

interface InputColorProps {
   field: FieldColor
   props: ControllerRenderProps<{ [x: string]: string | null }, string>
   name: string
}

const InputColor = ({ field, props, name }: InputColorProps) => {
   const config = field.config
   const { onChange, value } = props

   const [open, setOpen] = useState(false)
   const [color, setColor] = useState<string>(value ?? '')
   const [defaultValue, setDefaultValue] = useState<string | null>(null)

   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      let newValue = e.target.value

      if (newValue === '#') {
         return onChange(null)
      }

      if (newValue.length === 1 && !newValue.startsWith('#')) {
         newValue = '#' + newValue
      }

      return onChange(newValue.trim() === '' ? null : newValue)
   }

   const handleChangeColor = (value: ColorLike) => {
      const hex = rgbToHex(value as number[])
      setColor(hex)
   }

   useEffect(() => {
      if (!defaultValue && value) {
         setDefaultValue(value)
      }
   }, [value])

   useEffect(() => {
      onChange(color)
   }, [color, onChange])

   return (
      <Popover open={open} onOpenChange={setOpen}>
         <PopoverTrigger asChild>
            <div className="relative w-full">
               <FormControl>
                  <Input
                     {...props}
                     type="text"
                     value={value ?? ''}
                     onChange={handleChange}
                     maxLength={7}
                     placeholder={config.placeholder}
                     disabled={config.disabled}
                     className="uppercase"
                     data-testid={`form-input-${name}`}
                  />
               </FormControl>
               <div
                  className="absolute right-3 top-1/2 size-5 -translate-y-1/2 rounded border border-gray-200"
                  style={{ backgroundColor: value ?? 'transparent' }}
               />
            </div>
         </PopoverTrigger>
         <PopoverContent
            className="w-auto"
            align="start"
            onOpenAutoFocus={(e) => e.preventDefault()}
         >
            <ColorPicker
               onChange={handleChangeColor}
               value={color}
               defaultValue={defaultValue ?? '#FFFFFF'}
               className="h-[200px] w-[200px]"
            >
               <ColorPickerSelection />
               <div className="flex items-center gap-4">
                  <ColorPickerEyeDropper />
                  <div className="grid w-full gap-1">
                     <ColorPickerHue />
                  </div>
               </div>
            </ColorPicker>
         </PopoverContent>
      </Popover>
   )
}

InputColor.displayName = 'InputColor'

export { InputColor }
