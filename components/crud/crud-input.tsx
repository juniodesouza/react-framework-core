/* eslint-disable @typescript-eslint/no-explicit-any */
import { ControllerRenderProps } from 'react-hook-form'
import { Field } from '../../types'
import {
   InputAutoComplete,
   InputBoolean,
   InputCheckbox,
   InputColor,
   InputCurrency,
   InputDate,
   InputFile,
   InputFloat,
   InputNumber,
   InputPassword,
   InputPhone,
   InputRadio,
   InputSelect,
   InputString,
   InputTextarea,
   InputTextEditor,
   InputTime,
} from '../inputs'

interface CrudInputProps {
   field: Field
   props: ControllerRenderProps<{ [x: string]: any }, string>
   route: string
   name: string
}

const CrudInput = ({ field, props, route, name }: CrudInputProps) => {
   if (field.config.disabled && 'placeholder' in field.config) {
      field.config.placeholder = ''
   }

   switch (field.type) {
      case 'number':
         return <InputNumber field={field} props={props} name={name} />

      case 'string':
         return <InputString field={field} props={props} name={name} />

      case 'password':
         return <InputPassword field={field} props={props} name={name} />

      case 'autocomplete':
         return (
            <InputAutoComplete
               field={field}
               props={props}
               route={route}
               name={name}
               path={field.config.path}
            />
         )

      case 'select':
         return <InputSelect field={field} props={props} name={name} />

      case 'radio':
         return <InputRadio field={field} props={props} name={name} />

      case 'checkbox':
         return <InputCheckbox field={field} props={props} name={name} />

      case 'boolean':
         return <InputBoolean field={field} props={props} name={name} />

      case 'date':
         return <InputDate field={field} props={props} name={name} />

      case 'float':
         return <InputFloat field={field} props={props} name={name} />

      case 'currency':
         return <InputCurrency field={field} props={props} name={name} />

      case 'textarea':
         return <InputTextarea field={field} props={props} name={name} />

      case 'texteditor':
         return (
            <InputTextEditor
               field={field}
               props={props}
               route={route}
               name={name}
            />
         )

      case 'time':
         return <InputTime field={field} props={props} name={name} />

      case 'file':
         return (
            <InputFile
               field={field}
               props={props}
               route={route}
               name={name}
               container={field.config.container}
            />
         )

      case 'color':
         return <InputColor field={field} props={props} name={name} />

      case 'phone':
         return <InputPhone field={field} props={props} name={name} />
   }
}

InputTime.displayName = 'CrudInput'

export { CrudInput }
