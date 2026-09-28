import { Button } from '@/components/ui/button'
import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogFooter,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select'
import { BRAZILIAN_STATES } from '@/lib/fw/data/brazilian-states'
import { CepService } from '../services/cep.service'
import { useEffect, useRef, useState } from 'react'
import { mask } from 'remask'

const CEP_MASK = '99999-999'

export interface AddressFormData {
   cep: string
   street: string
   number: string
   complement?: string
   neighborhood: string
   city: string
   state: string
}

function filled(...parts: Array<string | undefined>): string[] {
   return parts.map((part) => part?.trim()).filter((part): part is string => Boolean(part))
}

export function formatAddressToDisplay(addr: AddressFormData): string {
   const streetLine = filled(addr.street, addr.number, addr.complement).join(', ')
   const cityState = filled(addr.city, addr.state).join(' - ')
   const place = filled(addr.neighborhood, cityState).join(', ')
   const line = filled(streetLine, place).join(' - ')
   const cep = addr.cep?.trim()

   return filled(line, cep).join(', ')
}

export function addressToStorage(addr: AddressFormData): string {
   return JSON.stringify(addr)
}

export function addressFromStorage(value: string | null): AddressFormData | null {
   if (value == null || value.trim() === '') return null

   try {
      const parsed = JSON.parse(value) as AddressFormData

      return {
         cep: parsed.cep,
         street: parsed.street,
         number: parsed.number,
         complement: parsed.complement,
         neighborhood: parsed.neighborhood,
         city: parsed.city,
         state: parsed.state,
      }
   } catch {
      return null
   }
}

export function formatStoredAddress(value: string | null): string {
   if (value == null || value.trim() === '') return ''

   const parsed = addressFromStorage(value)
   return parsed ? formatAddressToDisplay(parsed) : value
}

interface AddressDialogProps {
   open: boolean
   onOpenChange: (open: boolean) => void
   initialData: AddressFormData | null
   onSave: (data: AddressFormData) => void
   disabled?: boolean
}

const emptyForm: AddressFormData = {
   cep: '',
   street: '',
   number: '',
   complement: '',
   neighborhood: '',
   city: '',
   state: '',
}

export function AddressDialog({
   open,
   onOpenChange,
   initialData,
   onSave,
   disabled,
}: AddressDialogProps) {
   const [form, setForm] = useState<AddressFormData>(emptyForm)
   const [cepLoading, setCepLoading] = useState(false)
   const numberInputRef = useRef<HTMLInputElement>(null)

   useEffect(() => {
      if (open) {
         setForm(initialData ? { ...emptyForm, ...initialData } : emptyForm)
      }
   }, [open, initialData])

   const update = (key: keyof AddressFormData, value: string) => {
      setForm((prev) => ({ ...prev, [key]: value }))
   }

   const fetchCep = async (cepValue: string) => {
      const digits = cepValue.replace(/\D/g, '')
      if (digits.length !== 8) return
      setCepLoading(true)
      try {
         const data = await CepService.getCepInfo(digits)
         if (!data) return
         setForm((prev) => ({
            ...prev,
            street: data.street ?? prev.street,
            neighborhood: data.neighborhood ?? prev.neighborhood,
            city: data.city ?? prev.city,
            state: data.state ?? prev.state,
         }))
         numberInputRef.current?.focus()
      } catch {
         // CEP não encontrado ou erro de rede: não alterar outros campos
      } finally {
         setCepLoading(false)
      }
   }

   const handleCepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const masked = mask(e.target.value.replace(/\D/g, ''), CEP_MASK)
      update('cep', masked)
      if (masked.replace(/\D/g, '').length === 8) {
         void fetchCep(masked)
      }
   }

   const isValid =
      form.cep.trim() !== '' &&
      form.street.trim() !== '' &&
      form.number.trim() !== '' &&
      form.neighborhood.trim() !== '' &&
      form.city.trim() !== '' &&
      form.state.trim() !== ''

   const handleSave = () => {
      if (!isValid) return
      onSave(form)
      onOpenChange(false)
   }

   return (
      <Dialog open={open} onOpenChange={onOpenChange}>
         <DialogContent className="max-w-lg">
            <DialogHeader>
               <DialogTitle>Endereço</DialogTitle>
               <DialogDescription>
                  O CEP preenche automaticamente os outros campos.
               </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-2">
               <div className="grid gap-2">
                  <Label htmlFor="address-cep">
                     CEP<span className="text-destructive">*</span>
                  </Label>
                  <Input
                     id="address-cep"
                     placeholder="00000-000"
                     value={form.cep}
                     onChange={handleCepChange}
                     disabled={disabled}
                     maxLength={9}
                     inputMode="numeric"
                  />
               </div>
               <div className="grid grid-cols-[1fr_120px] gap-4">
                  <div className="grid gap-2">
                     <Label htmlFor="address-street">
                        Endereço<span className="text-destructive">*</span>
                     </Label>
                     <Input
                        id="address-street"
                        placeholder="Rua, avenida, etc."
                        value={form.street}
                        onChange={(e) => update('street', e.target.value)}
                        disabled={disabled || cepLoading}
                     />
                  </div>
                  <div className="grid gap-2">
                     <Label htmlFor="address-number">
                        Número<span className="text-destructive">*</span>
                     </Label>
                     <Input
                        ref={numberInputRef}
                        id="address-number"
                        placeholder="Número"
                        value={form.number}
                        onChange={(e) => update('number', e.target.value)}
                        disabled={disabled}
                     />
                  </div>
               </div>
               <div className="grid grid-cols-[1fr_1fr] gap-4">
                  <div className="grid gap-2">
                     <Label htmlFor="address-complement">Complemento</Label>
                     <Input
                        id="address-complement"
                        placeholder="Apto, sala, etc."
                        value={form.complement ?? ''}
                        onChange={(e) => update('complement', e.target.value)}
                        disabled={disabled}
                     />
                  </div>
                  <div className="grid gap-2">
                     <Label htmlFor="address-neighborhood">
                        Bairro<span className="text-destructive">*</span>
                     </Label>
                     <Input
                        id="address-neighborhood"
                        placeholder="Bairro"
                        value={form.neighborhood}
                        onChange={(e) => update('neighborhood', e.target.value)}
                        disabled={disabled || cepLoading}
                     />
                  </div>
               </div>
               <div className="grid grid-cols-[1fr_100px] gap-4">
                  <div className="grid gap-2">
                     <Label htmlFor="address-city">
                        Cidade<span className="text-destructive">*</span>
                     </Label>
                     <Input
                        id="address-city"
                        placeholder="Cidade"
                        value={form.city}
                        onChange={(e) => update('city', e.target.value)}
                        disabled={disabled || cepLoading}
                     />
                  </div>
                  <div className="grid gap-2">
                     <Label htmlFor="address-state">
                        Estado (UF)<span className="text-destructive">*</span>
                     </Label>
                     <Select
                        value={form.state}
                        onValueChange={(v) => update('state', v)}
                        disabled={disabled || cepLoading}
                     >
                        <SelectTrigger id="address-state">
                           <SelectValue placeholder="UF" />
                        </SelectTrigger>
                        <SelectContent>
                           {BRAZILIAN_STATES.map((s) => (
                              <SelectItem key={s.value} value={s.value}>
                                 {s.value}
                              </SelectItem>
                           ))}
                        </SelectContent>
                     </Select>
                  </div>
               </div>
            </div>
            <DialogFooter>
               <Button type="button" onClick={handleSave} disabled={!isValid || disabled}>
                  Salvar endereço
               </Button>
            </DialogFooter>
         </DialogContent>
      </Dialog>
   )
}
