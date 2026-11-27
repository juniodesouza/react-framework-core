import { Button } from '@/components/ui/button'
import {
   Sheet,
   SheetContent,
   SheetDescription,
   SheetFooter,
   SheetTitle,
   SheetTrigger,
} from '@/components/ui/sheet'
import { FilterIcon } from 'lucide-react'
import { useContext, useMemo, useRef } from 'react'
import { DataTableContext } from './data-table'
import { CrudHeader } from '../crud/crud-header'
import { CrudForm } from '../crud/crud-form'
import { Fields } from '../../types'
import { UseFormReturn } from 'react-hook-form'

const DataTableToolbarFilter = () => {
   const context = useContext(DataTableContext)
   if (context === null) {
      throw new Error('`DataTableToolbarFilter` must be used within `DataTable`')
   }

   const {
      fields,
      route,
      setTableFilters,
      tableFilters,
      openFilter,
      setOpenFilter,
      filterAutoCompleteDependencies,
   } = context
   const formInstanceRef = useRef<UseFormReturn | null>(null)

   const { filterFields, defaultValues } = useMemo(() => {
      const clonedFields = structuredClone(fields)
      const defaultValues: { [key: string]: unknown } = {}

      Object.keys(clonedFields).forEach((key: keyof Fields) => {
         const field = clonedFields[key]
         field.config.show = field.config.filter
         field.config.require = false
         field.config.disabled = false
         field.config.size = field.config.filterSize || 12
         field.config.description = undefined

         if (field.type == 'string') {
            field.config.inputType = undefined
         }

         if (field.type != 'boolean' && field.config.placeholder) {
            field.config.placeholder = undefined
         }

         if (['textarea', 'texteditor', 'file', 'color', 'phone'].includes(field.type)) {
            field.type = 'string'
         }

         if (['password'].includes(field.type)) {
            field.config.show = false
         }

         defaultValues[key] = null
         if (tableFilters[key] != null) {
            defaultValues[key] = tableFilters[key]
         }
         if (field.type === 'boolean') {
            clonedFields[key] = {
               ...field,
               type: 'select',
               config: {
                  ...field.config,
                  require: false,
                  itens: [
                     { value: 'all', label: 'Todos' },
                     { value: 'true', label: field.config.labelTrue ?? 'Sim' },
                     { value: 'false', label: field.config.labelFalse ?? 'Não' },
                  ],
               },
            }
            defaultValues[key] = tableFilters[key] == null ? 'all' : String(tableFilters[key])
         }
      })

      return {
         filterFields: clonedFields,
         defaultValues: defaultValues,
      }
   }, [fields, tableFilters])

   const fieldsToShow = useMemo(() => {
      return Object.entries(filterFields).filter(([, field]) => {
         return field.config.show
      })
   }, [filterFields])

   const onApplyFilters = () => {
      formInstanceRef.current?.handleSubmit(onSubmit)()
   }

   const onResetFilter = () => {
      formInstanceRef.current?.reset()
      setTableFilters({})
      setOpenFilter(false)
   }

   const onSubmit = () => {
      const filters = formInstanceRef.current?.getValues()
      if (filters) {
         Object.entries(fields).forEach(([key, field]) => {
            if (field.type === 'boolean') {
               filters[key] =
                  filters[key] === 'true' ? true : filters[key] === 'false' ? false : null
            }
         })
      }
      setTableFilters(filters || {})
      setOpenFilter(false)
   }

   if (fieldsToShow.length === 0) {
      return null
   }

   return (
      <Sheet open={openFilter} onOpenChange={setOpenFilter}>
         <SheetTrigger asChild data-testid="datatable-toolbar-filter">
            <Button variant="ghost" className="ml-2 h-8 border border-dashed text-xs">
               <FilterIcon size={12} />
               <span>Filtrar</span>
            </Button>
         </SheetTrigger>
         <SheetContent className="flex min-h-screen w-full flex-col p-0 sm:max-w-screen-sm">
            <SheetTitle className="sr-only"></SheetTitle>
            <SheetDescription className="sr-only"></SheetDescription>
            <CrudHeader
               className="border-b bg-muted/50 p-6"
               title="Filtrar"
               description="Utilize os filtros abaixo para refinar a busca e encontrar os registros desejados."
            />
            <div className="flex-1 overflow-y-auto px-6">
               <CrudForm
                  fields={filterFields}
                  defaultValues={defaultValues}
                  onSubmit={onSubmit}
                  isSending={false}
                  isDisabled={false}
                  formRef={(instance: UseFormReturn) => {
                     formInstanceRef.current = instance
                  }}
                  route={route}
                  showButtonSubmit={false}
                  validateForm={false}
                  autoCompleteDependencies={filterAutoCompleteDependencies}
               >
                  <button type="submit" className="hidden"></button>
               </CrudForm>
            </div>
            <SheetFooter className="w-full border-t bg-muted/50 p-6">
               <div className="flex justify-center gap-2">
                  <Button variant="outline" onClick={onResetFilter}>
                     Redefinir
                  </Button>
                  <Button onClick={onApplyFilters}>Aplicar filtros</Button>
               </div>
            </SheetFooter>
         </SheetContent>
      </Sheet>
   )
}

export default DataTableToolbarFilter
