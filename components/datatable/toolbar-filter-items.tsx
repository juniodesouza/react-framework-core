import { Badge } from '@/components/ui/badge'
import { X } from 'lucide-react'
import { DataTableContext } from './data-table'
import { useContext, useMemo } from 'react'
import { formatCurrency } from '@/lib/utils'
import { format } from 'date-fns'

export default function DataTableToolbarFilterItems() {
   const context = useContext(DataTableContext)
   if (context === null) {
      throw new Error(
         '`DataTableToolbarFilter` must be used within `DataTable`'
      )
   }

   const { fields, tableFilters, setTableFilters } = context

   const activeFilters = useMemo(() => {
      const getSelectLabel = (
         field: (typeof fields)[string],
         value: unknown
      ): string | null => {
         if (field.type !== 'select') {
            return null
         }

         const config = field.config as
            | { itens?: Array<{ value: string; label: string }> }
            | {
                 groups?: Array<{
                    items: Array<{ value: string; label: string }>
                 }>
              }

         const valueStr = String(value)

         // Busca em itens simples
         if ('itens' in config && config.itens) {
            const item = config.itens.find((item) => item.value === valueStr)
            return item ? item.label : null
         }

         // Busca em grupos
         if ('groups' in config && config.groups) {
            for (const group of config.groups) {
               const item = group.items.find((item) => item.value === valueStr)
               if (item) return item.label
            }
         }

         return null
      }

      return Object.keys(tableFilters)
         .filter((key) => {
            const value = tableFilters[key]
            return value !== null && value !== undefined && value !== ''
         })
         .map((key) => {
            const field = fields[key]
            const value = tableFilters[key]

            let displayValue: string = String(value)

            // Select
            if (field.type === 'select') {
               const selectLabel = getSelectLabel(field, value)
               if (selectLabel) {
                  displayValue = selectLabel
               }
            }

            // Boolean
            else if (field.type === 'boolean') {
               const config = field.config
               if (config.labelTrue && config.labelFalse) {
                  displayValue = value ? config.labelTrue : config.labelFalse
               } else {
                  displayValue = value ? 'Sim' : 'Não'
               }
            }

            // currency
            else if (field.type === 'currency') {
               displayValue =
                  (field.config.prefix ?? 'R$') +
                  ' ' +
                  formatCurrency(value as number, false)
            }

            //date
            else if (field.type === 'date') {
               displayValue = value
                  ? format(value.toString().replace('Z', ''), 'dd/MM/yyyy')
                  : ''
            }

            // Autocomplete
            else if (typeof value === 'object' && value !== null) {
               if ('label' in value) {
                  displayValue = String(value.label)
               } else if ('id' in value) {
                  displayValue = String(value.id)
               } else {
                  displayValue = JSON.stringify(value)
               }
            }

            return {
               key,
               label: field.label,
               value: displayValue,
            }
         })
   }, [tableFilters, fields])

   const handleRemoveFilter = (key: string) => {
      const newFilters = { ...tableFilters }
      newFilters[key] = null
      setTableFilters(newFilters)
   }

   if (activeFilters.length === 0) {
      return null
   }

   return (
      <div
         data-testid="datatable-toolbar-filter-items"
         className="mt-4 flex flex-wrap items-center gap-2"
      >
         <p className="text-xs">Filtros ativos:</p>
         {activeFilters.map((filter) => (
            <Badge key={filter.key} variant="outline">
               {filter.label}:{' '}
               <span className="ml-1 font-normal">{filter.value}</span>
               <X
                  className="ml-2 h-4 w-4 cursor-pointer"
                  onClick={() => handleRemoveFilter(filter.key)}
               />
            </Badge>
         ))}
      </div>
   )
}
