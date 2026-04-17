import { ControllerRenderProps } from 'react-hook-form'
import { FieldAutocomplete, ReferencesTypes } from '../../types'
import { cn } from '@/lib/utils'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
   CommandGroup,
   CommandItem,
   CommandList,
   CommandInputCustom,
} from '@/components/ui/command'
import { Command as CommandPrimitive } from 'cmdk'
import { Check, Search, X } from 'lucide-react'
import { FormControl } from '@/components/ui/form'
import { handleApiError } from '../../helpers/api-error-handler'
import { useCrud } from '../../context/crud-context'
import { useCrudForm } from '../crud/crud-form.context'
import { debounce } from 'lodash'

interface InputAutoCompleteProps {
   field: FieldAutocomplete
   props: ControllerRenderProps<
      { [x: string]: ReferencesTypes['autocomplete'] | null },
      string
   >
   route: string
   name: string
   path?: string
}

type Option = {
   id: number
   label: string
   [key: string]: unknown
}

const InputAutoComplete = ({
   field,
   props,
   route,
   name,
   path,
}: InputAutoCompleteProps) => {
   const config = field.config
   const { onChange, value } = props

   const inputChangeRef = useRef<boolean>(false)
   const inputRef = useRef<HTMLInputElement>(null)
   const listRef = useRef<HTMLDivElement>(null)

   const [options, setOptions] = useState<Option[]>([])
   const [isOpen, setOpen] = useState<boolean>(false)
   const [isLoading, setLoading] = useState<boolean>(false)
   const [inputValue, setInputValue] = useState<string>('')
   const [inputMessage, setInputMessage] = useState<string>('')

   const { api } = useCrud()
   const { getAutoCompleteDependency, getValues } = useCrudForm()

   const fetchOptions = async (search: string) => {
      setLoading(true)

      try {
         const params: Record<string, unknown> = { search }
         const dependency = getAutoCompleteDependency(props.name)
         if (dependency) {
            const dependencyParams = dependency(getValues())
            if (dependencyParams._message) {
               setInputMessage(dependencyParams._message as string)
               setLoading(false)
               setOpen(true)
               return
            }
            Object.assign(params, dependencyParams)
         }

         setInputMessage('')

         const response = await api.get<Option[]>(
            `${route}/autocomplete/${path ?? props.name}`,
            {
               params,
            }
         )

         setOptions(response.data)
         setLoading(false)
         setOpen(true)
      } catch (error) {
         handleApiError(error)
      }
   }

   const debouncedFetchOptions = useMemo(() => debounce(fetchOptions, 300), [])

   const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      const input = inputRef.current
      if (!input) {
         return
      }

      // Keep the options displayed when the user is typing
      if (!isOpen && options.length > 0) {
         setOpen(true)
      }

      // This is not a default behaviour of the <input /> field
      if (event.key === 'Enter' && input.value !== '') {
         const optionToSelect = options.find(
            (option) => option.label === input.value
         )
         if (optionToSelect) {
            onChange(optionToSelect)
         }
      }

      if (event.key === 'Escape') {
         input.blur()
      }
   }

   const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
      if (
         listRef.current &&
         listRef.current.contains(event.relatedTarget as Node)
      ) {
         return
      }

      setOpen(false)
      setInputValue(value?.label ?? '')
      setOptions([])
   }

   const handleFocus = () => {
      if (value == null) {
         fetchOptions('')
      }
   }

   const handleSelectOption = (selectedOption: Option) => {
      onChange(selectedOption)

      setTimeout(() => {
         inputRef?.current?.blur()
      }, 0)
   }

   const handleValueChange = (value: string) => {
      inputChangeRef.current = true

      setInputValue(value.trim() == '' ? '' : value)
      if (value.trim() == '') {
         onChange(null)
      }
   }

   const handleIconClear = () => {
      onChange(null)
      setTimeout(() => {
         inputRef.current?.focus()
      }, 0)
   }

   const handleIconSearch = () => {
      if (value == null) {
         inputRef.current?.focus()
      }
   }

   useEffect(() => {
      setInputValue(value?.label ?? '')
   }, [value])

   useEffect(() => {
      if (inputChangeRef.current) {
         debouncedFetchOptions(inputValue)
      }
      inputChangeRef.current = false

      return () => {
         debouncedFetchOptions.cancel()
      }
   }, [inputValue])

   return (
      <CommandPrimitive
         onKeyDown={handleKeyDown}
         className="h-9"
         shouldFilter={false}
      >
         <div className="relative">
            <Search
               onClick={handleIconSearch}
               className="absolute left-2.5 top-2.5 h-4 w-4 cursor-pointer text-muted-foreground"
            />
            <FormControl>
               <CommandInputCustom
                  className="pl-8 pr-8"
                  ref={inputRef}
                  value={inputValue}
                  onValueChange={handleValueChange}
                  onBlur={handleBlur}
                  onFocus={handleFocus}
                  placeholder={config.placeholder ?? 'Pesquisar...'}
                  disabled={config.disabled}
                  data-testid={`form-input-${name}`}
               />
            </FormControl>
            {!config.disabled && value && (
               <X
                  onClick={handleIconClear}
                  className="absolute right-3 top-2.5 h-4 w-4 cursor-pointer text-muted-foreground"
               />
            )}
         </div>

         <div className="relative mt-1">
            <div
               ref={listRef}
               onMouseDown={(event) => event.preventDefault()}
               className={cn(
                  'absolute top-0 z-10 w-full rounded-md bg-background outline-none animate-in fade-in-0 zoom-in-95',
                  isOpen ? 'block' : 'hidden'
               )}
            >
               <CommandList className="rounded-lg ring-1 ring-slate-200">
                  {options.length > 0 && (
                     <CommandGroup>
                        {options.map((option) => {
                           const isSelected = value?.id === option.id
                           return (
                              <CommandItem
                                 key={option.id}
                                 value={option.id + ' - ' + option.label}
                                 onMouseDown={(event) => {
                                    event.preventDefault()
                                    event.stopPropagation()
                                 }}
                                 onSelect={() => handleSelectOption(option)}
                                 className="flex w-full cursor-pointer items-center justify-between gap-2 pl-3"
                              >
                                 <div className="flex flex-col gap-0.5">
                                    <span
                                       dangerouslySetInnerHTML={{
                                          __html: option.label.replace(
                                             new RegExp(
                                                `(${inputValue})`,
                                                'gi'
                                             ),
                                             '<b>$1</b>'
                                          ),
                                       }}
                                    />
                                    {config.fieldsToShow &&
                                       config.fieldsToShow.map((extraField) => (
                                          <span
                                             key={extraField}
                                             className="text-xs text-muted-foreground"
                                             dangerouslySetInnerHTML={{
                                                __html: String(
                                                   option[extraField]
                                                ).replace(
                                                   new RegExp(
                                                      `(${inputValue})`,
                                                      'gi'
                                                   ),
                                                   '<b>$1</b>'
                                                ),
                                             }}
                                          />
                                       ))}
                                 </div>

                                 {isSelected && <Check className="w-4" />}
                              </CommandItem>
                           )
                        })}
                     </CommandGroup>
                  )}

                  {options.length == 0 && !isLoading && (
                     <CommandPrimitive.Empty className="select-none rounded-sm px-2 py-3 text-center text-sm">
                        {inputMessage || 'Nenhum resultado encontrado.'}
                     </CommandPrimitive.Empty>
                  )}
               </CommandList>
            </div>
         </div>
      </CommandPrimitive>
   )
}

InputAutoComplete.displayName = 'InputAutoComplete'

export { InputAutoComplete }
