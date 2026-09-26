import { ControllerRenderProps } from 'react-hook-form'
import { FieldString } from '../../types'
import { cn } from '@/lib/utils'
import { useEffect, useMemo, useRef, useState } from 'react'
import { CommandGroup, CommandItem, CommandList, CommandInputCustom } from '@/components/ui/command'
import { Command as CommandPrimitive } from 'cmdk'
import { Search, X } from 'lucide-react'
import { FormControl } from '@/components/ui/form'
import { debounce } from 'lodash'
import { mask } from 'remask'
import { loadPlacesLibrary } from '../../services/google-maps.service'
import {
   AddressFormData,
   addressToStorage,
   formatAddressToDisplay,
   formatStoredAddress,
} from '../address-dialog'

const CEP_MASK = '99999-999'

function componentText(
   components: google.maps.places.AddressComponent[] | undefined,
   type: string,
   form: 'long' | 'short' = 'long'
): string {
   const match = components?.find((item) => item.types.includes(type))
   if (!match) return ''

   const text = form === 'short' ? match.shortText : match.longText
   return text ?? ''
}

function placeToAddress(
   components: google.maps.places.AddressComponent[] | undefined
): AddressFormData {
   const cepDigits = componentText(components, 'postal_code').replace(/\D/g, '')
   const complement = componentText(components, 'subpremise')
   const neighborhood =
      componentText(components, 'sublocality_level_1') ||
      componentText(components, 'sublocality') ||
      componentText(components, 'neighborhood')
   const city =
      componentText(components, 'administrative_area_level_2') ||
      componentText(components, 'locality')

   const address: AddressFormData = {
      cep: cepDigits ? mask(cepDigits, CEP_MASK) : '',
      street: componentText(components, 'route'),
      number: componentText(components, 'street_number'),
      neighborhood,
      city,
      state: componentText(components, 'administrative_area_level_1', 'short'),
   }

   if (complement) {
      address.complement = complement
   }

   return address
}

interface InputGoogleAddressProps {
   field: FieldString
   props: ControllerRenderProps<{ [x: string]: string | null }, string>
   name: string
}

function highlight(text: string, query: string) {
   if (query.trim() === '') return text

   const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
   return text.replace(new RegExp(`(${escaped})`, 'gi'), '<b>$1</b>')
}

const InputGoogleAddress = ({ field, props, name }: InputGoogleAddressProps) => {
   const config = field.config
   const { onChange, value } = props

   const inputChangeRef = useRef(false)
   const inputRef = useRef<HTMLInputElement>(null)
   const listRef = useRef<HTMLDivElement>(null)
   const sessionTokenRef = useRef<google.maps.places.AutocompleteSessionToken>()
   const committedRef = useRef(formatStoredAddress(value))

   const [predictions, setPredictions] = useState<google.maps.places.PlacePrediction[]>([])
   const [isOpen, setOpen] = useState(false)
   const [isLoading, setLoading] = useState(false)
   const [inputValue, setInputValue] = useState(() => formatStoredAddress(value))

   const fetchPredictions = async (input: string) => {
      if (input.trim() === '') {
         setPredictions([])
         setLoading(false)
         setOpen(false)
         return
      }

      setLoading(true)

      try {
         const { AutocompleteSuggestion, AutocompleteSessionToken } = await loadPlacesLibrary()
         sessionTokenRef.current ??= new AutocompleteSessionToken()

         const { suggestions } = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
            input,
            sessionToken: sessionTokenRef.current,
            language: 'pt-BR',
            includedRegionCodes: ['br'],
         })

         setPredictions(
            suggestions.flatMap((suggestion) =>
               suggestion.placePrediction ? [suggestion.placePrediction] : []
            )
         )
         setLoading(false)
         setOpen(true)
      } catch {
         setPredictions([])
         setLoading(false)
         setOpen(true)
      }
   }

   const debouncedFetchPredictions = useMemo(() => debounce(fetchPredictions, 300), [])

   const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      const input = inputRef.current
      if (!input) return

      if (!isOpen && predictions.length > 0) {
         setOpen(true)
      }

      if (event.key === 'Enter' && input.value !== '') {
         const prediction = predictions.find((item) => item.text.toString() === input.value)
         if (prediction) {
            void handleSelect(prediction)
         }
      }

      if (event.key === 'Escape') {
         input.blur()
      }
   }

   const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
      if (listRef.current && listRef.current.contains(event.relatedTarget as Node)) {
         return
      }

      setOpen(false)
      setInputValue(committedRef.current)
      setPredictions([])
   }

   const handleSelect = async (prediction: google.maps.places.PlacePrediction) => {
      setOpen(false)
      setPredictions([])

      try {
         const place = prediction.toPlace()
         await place.fetchFields({ fields: ['addressComponents'] })
         const address = placeToAddress(place.addressComponents)
         const display = formatAddressToDisplay(address)

         sessionTokenRef.current = undefined
         committedRef.current = display
         setInputValue(display)
         onChange(addressToStorage(address))
      } catch {
         setInputValue(committedRef.current)
      }

      setTimeout(() => {
         inputRef.current?.blur()
      }, 0)
   }

   const handleValueChange = (next: string) => {
      inputChangeRef.current = true
      setInputValue(next.trim() === '' ? '' : next)

      if (next.trim() === '') {
         sessionTokenRef.current = undefined
         committedRef.current = ''
         onChange(null)
      }
   }

   const handleIconClear = () => {
      sessionTokenRef.current = undefined
      committedRef.current = ''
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
      const display = formatStoredAddress(value)
      committedRef.current = display
      setInputValue(display)
   }, [value])

   useEffect(() => {
      if (inputChangeRef.current) {
         debouncedFetchPredictions(inputValue)
      }
      inputChangeRef.current = false

      return () => {
         debouncedFetchPredictions.cancel()
      }
   }, [inputValue])

   return (
      <CommandPrimitive onKeyDown={handleKeyDown} className="h-9" shouldFilter={false}>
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
                  placeholder={config.placeholder ?? 'Pesquisar endereço...'}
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
                  {predictions.length > 0 && (
                     <CommandGroup>
                        {predictions.map((prediction) => {
                           const label = prediction.text.toString()
                           const mainText = prediction.mainText?.toString() ?? label
                           const secondaryText = prediction.secondaryText?.toString()

                           return (
                              <CommandItem
                                 key={prediction.placeId}
                                 value={prediction.placeId + ' - ' + label}
                                 onMouseDown={(event) => {
                                    event.preventDefault()
                                    event.stopPropagation()
                                 }}
                                 onSelect={() => void handleSelect(prediction)}
                                 className="flex w-full cursor-pointer items-center gap-2 pl-3"
                              >
                                 <div className="flex flex-col gap-0.5">
                                    <span
                                       dangerouslySetInnerHTML={{
                                          __html: highlight(mainText, inputValue),
                                       }}
                                    />
                                    {secondaryText && (
                                       <span
                                          className="text-xs text-muted-foreground"
                                          dangerouslySetInnerHTML={{
                                             __html: highlight(secondaryText, inputValue),
                                          }}
                                       />
                                    )}
                                 </div>
                              </CommandItem>
                           )
                        })}
                     </CommandGroup>
                  )}

                  {predictions.length == 0 && !isLoading && (
                     <CommandPrimitive.Empty className="select-none rounded-sm px-2 py-3 text-center text-sm">
                        Nenhum resultado encontrado.
                     </CommandPrimitive.Empty>
                  )}
               </CommandList>
            </div>
         </div>
      </CommandPrimitive>
   )
}

InputGoogleAddress.displayName = 'InputGoogleAddress'

export { InputGoogleAddress }
