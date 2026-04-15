import { FormControl } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { ControllerRenderProps } from 'react-hook-form'
import { FieldPassword } from '../../types'
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
   Popover,
   PopoverContent,
   PopoverTrigger,
} from '@/components/ui/popover'
import { Alert, AlertDescription } from '@/components/ui/alert'

interface InputPasswordProps {
   field: FieldPassword
   props: ControllerRenderProps<{ [x: string]: string | null }, string>
   name: string
}

const InputPassword = ({ field, props, name }: InputPasswordProps) => {
   const config = field.config
   const { onChange, value } = props

   const [openCriteria, setOpenCriteria] = useState(false)
   const [showPassword, setShowPassword] = useState(false)

   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value
      onChange(newValue.trim() === '' ? null : newValue)
   }

   const inputComponent = (
      <div className="relative">
         <FormControl>
            <Input
               {...props}
               type={showPassword ? 'text' : 'password'}
               placeholder={config.placeholder}
               disabled={config.disabled}
               value={value ?? ''}
               onChange={handleChange}
               onFocus={() => setOpenCriteria(true)}
               onBlur={() => setOpenCriteria(false)}
               className="pr-8"
               data-testid={`form-input-${name}`}
            />
         </FormControl>
         <Button
            type="button"
            size="icon"
            variant="ghost"
            className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground"
            onClick={() => setShowPassword((prev) => !prev)}
         >
            {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
         </Button>
      </div>
   )

   if (!config.criteria) {
      return inputComponent
   }

   const criteriaComponent = (
      <Alert className="border-none">
         <AlertDescription>
            <ul className="ml-4 list-disc space-y-1">
               {config.criteria?.map((item) => {
                  const ok = item.reg.test(value ?? '')
                  return (
                     <li
                        key={item.label}
                        className={ok ? 'text-green-600' : 'text-red-600'}
                     >
                        {item.label}
                     </li>
                  )
               })}
            </ul>
         </AlertDescription>
      </Alert>
   )

   return (
      <Popover open={openCriteria}>
         <PopoverTrigger asChild>{inputComponent}</PopoverTrigger>
         <PopoverContent
            className="p-0"
            align="start"
            onOpenAutoFocus={(e) => e.preventDefault()}
         >
            {criteriaComponent}
         </PopoverContent>
      </Popover>
   )
}
InputPassword.displayName = 'InputPassword'

export { InputPassword }
