export type FieldSizes = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12

export type FieldTypes =
   | 'number'
   | 'string'
   | 'password'
   | 'autocomplete'
   | 'select'
   | 'boolean'
   | 'date'
   | 'float'
   | 'currency'
   | 'textarea'
   | 'texteditor'
   | 'time'
   | 'file'
   | 'color'
   | 'phone'
   | 'radio'
   | 'checkbox'

export type ReferencesTypes = {
   number: number
   string: string
   password: string
   autocomplete: {
      id: number | string
      label: string
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      [key: string]: any
   }
   select: string
   boolean: boolean
   date: Date
   float: number
   currency: number
   textarea: string
   texteditor: string
   time: string
   file: string
   color: string
   phone: string
   radio: string
   checkbox: string[]
}

export interface FieldConfig {
   /**
    * Defines whether the field is displayed in the form.
    */
   edit: boolean

   /**
    * Defines whether the field is displayed in the list.
    */
   list: boolean

   /**
    * Defines whether the field is displayed in the filter.
    */
   filter?: boolean

   /**
    * Defines the field size in the filter.
    * @see FieldSizes
    * @example 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12
    */
   filterSize?: FieldSizes

   /**
    * Defines the field size in the form.
    */
   show?: boolean

   /**
    * Defines the field size in the form.
    * @see FieldSizes
    * @example 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12
    */
   size?: FieldSizes

   /**
    * Defines whether the field is disabled.
    */
   disabled?: boolean

   /**
    * Field description.
    */
   description?: string
}

export interface NumberConfig extends FieldConfig {
   /**
    * Defines whether the field is required.
    */
   require: boolean

   /**
    * Placeholder text for the input.
    */
   placeholder?: string

   /**
    * Minimum value allowed.
    */
   min?: number

   /**
    * Maximum value allowed.
    */
   max?: number

   /**
    * Suffix text for the input.
    */
   suffix?: string
}

interface StringConfigBase extends FieldConfig {
   /**
    * Defines whether the field is required.
    */
   require: boolean

   /**
    * Defines whether the field is searchable.
    */
   search?: boolean

   /**
    * Placeholder text for the input.
    */
   placeholder?: string

   /**
    * Validations for the field.
    * - `cnpj` → Validates whether the entered value is a valid CNPJ.
    * - `cpf` → Validates whether the entered value is a valid CPF.
    * - `document` → Validates whether the entered value is a valid document (CNPJ or CPF).
    * - `email` → Validates whether the entered value is a valid email.
    * - `phone` → Validates whether the entered value is a valid phone number.
    * - `cep` → Validates whether the entered value is a valid CEP.
    * - `multilanguage` → Validates whether the entered value is a valid multilanguage.
    * - `color` → Validates whether the entered value is a valid color.
    * - `url` → Validates whether the entered value is a valid URL or domain.
    * - `googleAddress` → Address chosen from Google Places suggestions.
    */
   inputType?:
      | 'cnpj'
      | 'cpf'
      | 'document'
      | 'email'
      | 'phone'
      | 'cep'
      | 'multilanguage'
      | 'url'
      | 'address'
      | 'googleAddress'

   /**
    * Suffix text for the input.
    */
   suffix?: string

   /**
    * Defines whether the field has a character count.
    */
   charCount?: boolean

   /**
    * Maximum number of characters allowed.
    */
   maxLength?: number
}

interface StringConfigWithCustomMask extends FieldConfig {
   /**
    * Defines whether the field is required.
    */
   require: boolean

   /**
    * Placeholder text for the input.
    */
   placeholder?: string

   /**
    * Mask for the field.
    * - `custom` → Custom mask for the field.
    */
   inputType: 'custom'

   /**
    * Custom mask for the field.
    *
    * - `9` → Numbers only (`0-9`)
    * - `a` → Letters only (`a-z, A-Z`)
    * - `*` → Numbers and letters (`0-9, a-z, A-Z`)
    *
    * **Examples:**
    * - `"aaa-9999"` → Accepts `"abc-1234"`
    * - `"99/99/9999"` → Accepts `"12/05/2024"`
    */
   mask: string

   /**
    * Suffix text for the input.
    */
   suffix?: string

   /**
    * Defines whether the field has a character count.
    */
   charCount?: boolean

   /**
    * Maximum number of characters allowed.
    */
   maxLength?: number
}

export type StringConfig = StringConfigBase | StringConfigWithCustomMask

export interface PasswordConfig extends FieldConfig {
   /**
    * Defines whether the field is required.
    */
   require: boolean

   /**
    * Placeholder text for the input.
    */
   placeholder?: string

   /**
    * Array of criteria to be validated.
    * Each criterion has a label and a regular expression to test the input.
    * @example
    * [
    *   { reg: /.{6,}/, label: 'Minimum 6 characters' },
    *   { reg: /[A-Z]/, label: 'At least one uppercase letter' },
    *   { reg: /[a-z]/, label: 'At least one lowercase letter' },
    *   { reg: /[0-9]/, label: 'At least one number' },
    *   { reg: /[@#!%&*]/, label: 'At least one special character' }
    * ]
    */
   criteria?: {
      reg: RegExp
      label: string
   }[]
}

export interface AutocompleteConfig extends FieldConfig {
   /**
    * Defines whether the field is required.
    */
   require: boolean

   /**
    * Defines whether the field is searchable.
    */
   search?: boolean

   /**
    * Placeholder text for the input.
    */
   placeholder?: string

   /**
    * Path to the autocomplete.
    */
   path?: string

   /**
    * Extra fields to be shown in the autocomplete.
    * @example ['document', 'email']
    */
   fieldsToShow?: string[]
}

export interface SelectItem {
   value: string
   label: string
}

export interface SelectGroup {
   label: string
   items: SelectItem[]
}

// Configuração para select com itens simples
export interface SelectConfigWithItems extends FieldConfig {
   /**
    * Defines whether the field is required.
    */
   require: boolean

   /**
    * Placeholder text for the input.
    */
   placeholder?: string

   /**
    * Items to be displayed in the select.
    * @example [{ value: '1', label: 'Option 1' }, { value: '2', label: 'Option 2' }]
    */
   itens: [{ value: string; label: string }, ...{ value: string; label: string }[]]

   /**
    * Groups of items to be displayed in the select.
    * Not allowed when using 'itens'.
    */
   groups?: never
}

// Configuração para select com grupos
export interface SelectConfigWithGroups extends FieldConfig {
   /**
    * Defines whether the field is required.
    */
   require: boolean

   /**
    * Placeholder text for the input.
    */
   placeholder?: string

   /**
    * Items to be displayed in the select.
    * Not allowed when using 'groups'.
    */
   itens?: never

   /**
    * Groups of items to be displayed in the select.
    * @example [
    *   { label: 'Group 1', items: [{ value: '1', label: 'Option 1' }] },
    *   { label: 'Group 2', items: [{ value: '2', label: 'Option 2' }] }
    * ]
    */
   groups: SelectGroup[]
}

// Union type que garante que um ou outro seja obrigatório
export type SelectConfig = SelectConfigWithItems | SelectConfigWithGroups

export interface RadioConfig extends FieldConfig {
   /**
    * Defines whether the field is required.
    */
   require: boolean

   /**
    * Placeholder text for the input.
    */
   placeholder?: string

   /**
    * Items to be displayed in the radio group.
    * @example [{ value: '1', label: 'Option 1' }, { value: '2', label: 'Option 2' }]
    */
   itens: [{ value: string; label: string }, ...{ value: string; label: string }[]]
}

export interface CheckboxConfig extends FieldConfig {
   /**
    * Defines whether the field is required (at least one item selected).
    */
   require: boolean

   /**
    * Placeholder text for the input.
    */
   placeholder?: string

   /**
    * Items to be displayed as checkboxes (multiple selection).
    * @example [{ value: '1', label: 'Option 1' }, { value: '2', label: 'Option 2' }]
    */
   itens: [{ value: string; label: string }, ...{ value: string; label: string }[]]

   listStyle?: 'vertical' | 'horizontal'
}

export interface BooleanConfig extends FieldConfig {
   /**
    * Defines whether the field is required.
    */
   require?: boolean

   /**
    * Label to be displayed when the value is `true`.
    */
   labelTrue?: string

   /**
    * Label to be displayed when the value is `false`.
    */
   labelFalse?: string

   /**
    * Default value.
    */
   default: boolean
}

export interface DateConfig extends FieldConfig {
   /**
    * Defines whether the field is required.
    */
   require: boolean

   /**
    * Placeholder text for the input.
    */
   placeholder?: string

   /**
    * Maximum date allowed.
    */
   maxDate?: Date

   /**
    * Minimum date allowed.
    */
   minDate?: Date
}

export interface FloatConfig extends FieldConfig {
   /**
    * Defines whether the field is required.
    */
   require: boolean

   /**
    * Placeholder text for the input.
    */
   placeholder?: string

   /**
    * Number of decimal places.
    */
   decimalPlaces: number

   /**
    * Suffix text for the input.
    */
   suffix?: string
}

export interface CurrencyConfig extends FieldConfig {
   /**
    * Defines whether the field is required.
    */
   require: boolean

   /**
    * Placeholder text for the input.
    */
   placeholder?: string

   /**
    * Prefix to be displayed before the value.
    */
   prefix?: string
}

export interface TextareaConfig extends FieldConfig {
   /**
    * Defines whether the field is required.
    */
   require: boolean

   /**
    * Placeholder text for the input.
    */
   placeholder?: string

   /**
    * Number of rows to be displayed in the textarea.
    */
   rows?: number

   /**
    * Validations for the field.
    * - `multilanguage` → Validates whether the entered value is a valid multilanguage.
    */
   inputType?: 'multilanguage'

   /**
    * Defines whether the field has a character count.
    */
   charCount?: boolean

   /**
    * Maximum number of characters allowed.
    */
   maxLength?: number
}

export interface TextEditorConfig extends FieldConfig {
   /**
    * Defines whether the field is required.
    */
   require: boolean

   /**
    * Placeholder text for the input.
    */
   placeholder?: string

   /**
    * Number of rows to be displayed in the texteditor
    */
   rows?: number

   /**
    * Validations for the field.
    * - `multilanguage` → Validates whether the entered value is a valid multilanguage.
    */
   inputType?: 'multilanguage'
}

export interface TimeConfig extends FieldConfig {
   /**
    * Defines whether the field is required.
    */
   require: boolean

   /**
    * Placeholder text for the input.
    */
   placeholder?: string
}

export interface FileConfig extends FieldConfig {
   /**
    * Defines whether the field is required.
    */
   require: boolean

   /**
    * Placeholder text for the input.
    */
   placeholder?: string

   /**
    * Container to upload the file.
    */
   container?: string

   /**
    * Array of accepted file types.
    * @example { 'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.ico'] }
    * @example { 'application/pdf': ['.pdf'] }
    */
   acceptedFiles?: {
      [key: string]: string[]
   }

   /**
    * Defines whether the field is cropped.
    */
   crop?: {
      aspect?: 'square' | 'landscape' | 'portrait' | 'circular' | number
   }

   /**
    * Defines if a file will return with multilanguage options
    */
   multilanguage?: boolean

   /**
    * Maximum allowed file size in bytes. When exceeded, an error toast is shown.
    * @example 10 * 1024 * 1024 // 10MB
    */
   maxSize?: number
}

export interface ColorConfig extends FieldConfig {
   /**
    * Defines whether the field is required.
    */
   require: boolean

   /**
    * Placeholder text for the input.
    */
   placeholder?: string
}

export interface PhoneConfig extends FieldConfig {
   /**
    * Defines whether the field is required.
    */
   require: boolean

   /**
    * Placeholder text for the input.
    */
   placeholder?: string

   /**
    * Defines whether the field is searchable.
    */
   search?: boolean
}

export type ConfigTypes =
   | StringConfig
   | NumberConfig
   | PasswordConfig
   | AutocompleteConfig
   | SelectConfig
   | BooleanConfig
   | DateConfig
   | FloatConfig
   | CurrencyConfig
   | TextareaConfig
   | TextEditorConfig
   | TimeConfig
   | FileConfig
   | ColorConfig
   | PhoneConfig
   | RadioConfig
   | CheckboxConfig

interface BaseField {
   /**
    * Field label.
    */
   label: string

   /**
    * Field type.
    * @see FieldTypes
    * @example 'string | number | password | autocomplete | select | boolean | date | float | currency | textarea | texteditor | time | file'
    */
   type: FieldTypes

   /**
    * Field configuration.
    */
   config: ConfigTypes
}

export interface FieldString extends BaseField {
   type: 'string'
   config: StringConfig
}

export interface FieldNumber extends BaseField {
   type: 'number'
   config: NumberConfig
}

export interface FieldPassword extends BaseField {
   type: 'password'
   config: PasswordConfig
}

export interface FieldAutocomplete extends BaseField {
   type: 'autocomplete'
   config: AutocompleteConfig
}

export interface FieldSelect extends BaseField {
   type: 'select'
   config: SelectConfig
}

export interface FieldBoolean extends BaseField {
   type: 'boolean'
   config: BooleanConfig
}

export interface FieldDate extends BaseField {
   type: 'date'
   config: DateConfig
}

export interface FieldFloat extends BaseField {
   type: 'float'
   config: FloatConfig
}

export interface FieldCurrency extends BaseField {
   type: 'currency'
   config: CurrencyConfig
}

export interface FieldTextarea extends BaseField {
   type: 'textarea'
   config: TextareaConfig
}

export interface FieldTextEditor extends BaseField {
   type: 'texteditor'
   config: TextEditorConfig
}

export interface FieldTime extends BaseField {
   type: 'time'
   config: TimeConfig
}

export interface FieldFile extends BaseField {
   type: 'file'
   config: FileConfig
}

export interface FieldColor extends BaseField {
   type: 'color'
   config: ColorConfig
}

export interface FieldPhone extends BaseField {
   type: 'phone'
   config: PhoneConfig
}

export interface FieldRadio extends BaseField {
   type: 'radio'
   config: RadioConfig
}

export interface FieldCheckbox extends BaseField {
   type: 'checkbox'
   config: CheckboxConfig
}

/**
 * Field types of the model.
 */
export type Field =
   | FieldString
   | FieldNumber
   | FieldPassword
   | FieldAutocomplete
   | FieldSelect
   | FieldBoolean
   | FieldDate
   | FieldFloat
   | FieldCurrency
   | FieldTextarea
   | FieldTextEditor
   | FieldTime
   | FieldFile
   | FieldColor
   | FieldPhone
   | FieldRadio
   | FieldCheckbox

/**
 * Fields of the model.
 */
export interface Fields {
   [k: string]: Field
}

/**
 * Maps field types to their exact TypeScript types
 */
export type FieldTypeMap<T extends Field> = T extends FieldString
   ? string
   : T extends FieldNumber
     ? number
     : T extends FieldPassword
       ? string
       : T extends FieldAutocomplete
         ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
           { id: number | string; label: string; [key: string]: any }
         : T extends FieldSelect
           ? string
           : T extends FieldBoolean
             ? boolean
             : T extends FieldDate
               ? Date
               : T extends FieldFloat
                 ? number
                 : T extends FieldCurrency
                   ? number
                   : T extends FieldTextarea
                     ? string
                     : T extends FieldTextEditor
                       ? string
                       : T extends FieldTime
                         ? string
                         : T extends FieldFile
                           ? string
                           : T extends FieldColor
                             ? string
                             : T extends FieldPhone
                               ? string
                               : T extends FieldRadio
                                 ? string
                                 : T extends FieldCheckbox
                                   ? string[]
                                   : never

/**
 * Maps model fields to their exact types
 */
export type ModelData<T extends ModelConfig> = {
   [K in keyof T['fields']]: FieldTypeMap<T['fields'][K]> | null
}

export interface ModelConfig {
   /**
    * label to be displayed in the page.
    */
   label: string

   /**
    * Route to fetch the data.
    */
   route: string

   /**
    * Model settings.
    */
   settings: {
      /**
       * Defines whether the create action is enabled.
       */
      create: boolean

      /**
       * Defines whether the edit action is enabled.
       */
      edit: boolean

      /**
       * Defines whether the delete action is enabled.
       */
      delete: boolean
   }

   /**
    * Defines the fields of the model.
    */
   fields: Fields
}
