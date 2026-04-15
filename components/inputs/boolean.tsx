import { FormControl, useFormField } from '@/components/ui/form'
import { ControllerRenderProps } from 'react-hook-form'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { FieldBoolean } from '../../types'

interface InputBooleanProps {
   field: FieldBoolean
   props: ControllerRenderProps<{ [x: string]: boolean }, string>
   name: string
}

const InputBoolean = ({ field, props, name }: InputBooleanProps) => {
   const config = field.config

   const { formItemId } = useFormField()

   return (
      <div className="flex items-center gap-1 pt-2">
         <FormControl>
            <Switch
               {...props}
               value={undefined}
               checked={props.value}
               onCheckedChange={props.onChange}
               disabled={!!config.disabled}
               data-testid={`form-input-${name}`}
            />
         </FormControl>{' '}
         {config.labelTrue && config.labelFalse && (
            <Label htmlFor={formItemId} className="cursor-pointer">
               {props.value ? config.labelTrue : config.labelFalse}
            </Label>
         )}
      </div>
   )
}

InputBoolean.displayName = 'InputBoolean'

export { InputBoolean }
