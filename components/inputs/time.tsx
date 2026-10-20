import { FormControl } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { ControllerRenderProps } from 'react-hook-form'
import { FieldTime } from '../../types'
import { Clock } from 'lucide-react'
import { mask } from 'remask'
import { useEffect, useRef, useState } from 'react'

interface InputTimeProps {
   field: FieldTime
   props: ControllerRenderProps<{ [x: string]: string | null }, string>
   name: string
}

const pad = (n: number) => String(n).padStart(2, '0')
const HOURS = Array.from({ length: 24 }, (_, i) => pad(i))
const MINUTES = Array.from({ length: 60 }, (_, i) => pad(i))
const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/

interface TimeColumnProps {
   label: string
   items: string[]
   selected: string
   onSelect: (item: string) => void
}

const TimeColumn = ({ label, items, selected, onSelect }: TimeColumnProps) => {
   const listRef = useRef<HTMLDivElement>(null)

   useEffect(() => {
      const list = listRef.current
      const item = list?.querySelector<HTMLElement>('[data-selected="true"]')
      if (!list || !item) return
      list.scrollTop = item.offsetTop - list.clientHeight / 2 + item.clientHeight / 2
   }, [])

   return (
      <div className="flex w-16 flex-col">
         <span className="py-2 text-center text-xs font-medium">{label}</span>
         <div
            ref={listRef}
            className="relative h-48 overflow-y-auto px-1 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
         >
            {items.map((item) => (
               <button
                  key={item}
                  type="button"
                  data-selected={item === selected}
                  onClick={() => onSelect(item)}
                  className={cn(
                     'w-full rounded-md py-1.5 text-center text-sm',
                     item === selected
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  )}
               >
                  {item}
               </button>
            ))}
         </div>
      </div>
   )
}

const InputTime = ({ field, props, name }: InputTimeProps) => {
   const config = field.config
   const { onChange, value } = props

   const [open, setOpen] = useState(false)
   const [draft, setDraft] = useState({ hour: '00', minute: '00' })

   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value

      if (newValue == '') {
         return onChange(null)
      }

      const maskedValue = mask(newValue, '99:99')

      return onChange(maskedValue)
   }

   const handleOpenChange = (nextOpen: boolean) => {
      if (nextOpen) {
         if (config.disabled) return
         const [hour, minute] =
            value && TIME_REGEX.test(value)
               ? value.split(':')
               : [pad(new Date().getHours()), pad(new Date().getMinutes())]
         setDraft({ hour, minute })
      }
      setOpen(nextOpen)
   }

   const handleConfirm = () => {
      onChange(`${draft.hour}:${draft.minute}`)
      setOpen(false)
   }

   const handleClear = () => {
      onChange(null)
      setOpen(false)
   }

   return (
      <Popover open={open} onOpenChange={handleOpenChange}>
         <PopoverTrigger asChild>
            <div className="relative">
               <FormControl>
                  <Input
                     {...props}
                     type="text"
                     inputMode="numeric"
                     className="pr-8"
                     placeholder={config.placeholder}
                     disabled={config.disabled}
                     value={value ?? ''}
                     onChange={handleChange}
                     data-testid={`form-input-${name}`}
                  />
               </FormControl>
               <Clock
                  onClick={(event) => {
                     event.stopPropagation()
                     handleOpenChange(true)
                  }}
                  className="absolute right-3 top-2.5 h-4 w-4 cursor-pointer text-muted-foreground"
               />
            </div>
         </PopoverTrigger>
         <PopoverContent
            className="w-auto p-0"
            align="start"
            onOpenAutoFocus={(e) => e.preventDefault()}
         >
            <div className="flex divide-x">
               <TimeColumn
                  label="Hora"
                  items={HOURS}
                  selected={draft.hour}
                  onSelect={(hour) => setDraft((d) => ({ ...d, hour }))}
               />
               <TimeColumn
                  label="Minuto"
                  items={MINUTES}
                  selected={draft.minute}
                  onSelect={(minute) => setDraft((d) => ({ ...d, minute }))}
               />
            </div>
            <div className="flex items-center justify-between border-t p-2">
               <Button type="button" variant="ghost" size="sm" onClick={handleClear}>
                  Limpar
               </Button>
               <Button type="button" variant="outline" size="sm" onClick={handleConfirm}>
                  OK
               </Button>
            </div>
         </PopoverContent>
      </Popover>
   )
}

InputTime.displayName = 'InputTime'

export { InputTime }
