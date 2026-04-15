import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
} from '@/components/ui/table'
import { Field, ModelConfig, ModelData } from '../../types'
import { DataTableContext, useDataTable } from './data-table'
import { Skeleton } from '@/components/ui/skeleton'
import { useContext } from 'react'
import { Button } from '@/components/ui/button'
import {
   Tooltip,
   TooltipContent,
   TooltipProvider,
   TooltipTrigger,
} from '@/components/ui/tooltip'
import { format } from 'date-fns'
import { formatCurrency } from '@/lib/utils'

const formatDataTable = (
   field: Field,
   value: unknown,
   rowData: unknown,
   customFormatter?: (props: {
      value: unknown
      field: Field
      rowData: unknown
   }) => React.ReactNode
): React.ReactNode => {
   if (customFormatter) {
      return customFormatter({ value, field, rowData })
   }

   if (value && field.type == 'date') {
      return format(value.toString().replace('Z', ''), 'dd/MM/yyyy')
   }

   if (field.type == 'boolean') {
      return (value as boolean)
         ? (field.config.labelTrue ?? 'Sim')
         : (field.config.labelFalse ?? 'Não')
   }

   if (field.type == 'select') {
      const findOption = (items: { value: string; label: string }[]) => {
         return items.find((option) => option.value === value)
      }

      if ('groups' in field.config && field.config.groups) {
         for (const group of field.config.groups) {
            const option = findOption(group.items)
            if (option) return option.label
         }
         return ''
      }

      if ('itens' in field.config && field.config.itens) {
         const option = findOption(field.config.itens)
         return option?.label ?? ''
      }

      return ''
   }

   if (field.type == 'float') {
      const floatValue = (value as number)
         .toFixed(field.config.decimalPlaces)
         .replace('.', ',')

      if ('suffix' in field.config && field.config.suffix) {
         return floatValue + field.config.suffix
      }

      return floatValue
   }

   if (field.type == 'currency') {
      const formattedValue = formatCurrency(value as number, false)
      return (field.config.prefix ?? 'R$') + ' ' + formattedValue
   }

   if (field.type == 'password') {
      return '********'
   }

   if (field.type == 'autocomplete') {
      if (
         typeof value === 'object' &&
         (value as { label: string })?.label !== null
      ) {
         return (value as { label: string }).label
      }
   }

   if (
      'inputType' in field.config &&
      field.config.inputType === 'multilanguage'
   ) {
      try {
         const translations = JSON.parse(value as string)
         return translations['pt']
      } catch (error) {
         return '__no_translation__'
      }
   }

   if (
      (field.type == 'string' || field.type == 'number') &&
      'suffix' in field.config &&
      field.config.suffix
   ) {
      return (value as string) + field.config.suffix
   }

   return (value ?? '') as string
}

const DataTableContent = () => {
   const context = useContext(DataTableContext)

   if (context === null)
      throw new Error('`DataTableContent` must be used within `DataTable`')

   const { isLoading, data, fields, rowActions, fieldFormatters } =
      useDataTable()

   return (
      <div data-testid="datatable-content" className="my-3 rounded-md border">
         <Table>
            <TableHeader>
               <TableRow className="bg-muted/40">
                  {Object.keys(fields).map((key, idx) => {
                     if (fields[key].config.list) {
                        return (
                           <TableHead key={idx}>{fields[key].label}</TableHead>
                        )
                     }
                  })}
                  {rowActions && (
                     <TableHead className="w-[8%] text-center">Ações</TableHead>
                  )}
               </TableRow>
            </TableHeader>
            <TableBody>
               {isLoading
                  ? Array.from({ length: 5 }).map((_, index) => (
                       <TableRow key={index} className="even:bg-muted/40">
                          {Object.keys(fields).map((key, idx) => {
                             if (fields[key].config.list) {
                                return (
                                   <TableCell key={idx}>
                                      <Skeleton className="w-100 h-4" />
                                   </TableCell>
                                )
                             }
                          })}
                          {rowActions && (
                             <TableCell>
                                <Skeleton className="w-100 h-4" />
                             </TableCell>
                          )}
                       </TableRow>
                    ))
                  : data.map((rowData, index) => (
                       <TableRow key={index} className="even:bg-muted/40">
                          {Object.keys(fields).map((key, idx) => {
                             if (fields[key].config.list) {
                                return (
                                   <TableCell key={idx}>
                                      {formatDataTable(
                                         fields[key],
                                         data[index][key],
                                         rowData,
                                         fieldFormatters?.[key]
                                      )}
                                   </TableCell>
                                )
                             }
                          })}
                          {rowActions && (
                             <TableCell>
                                <div className="flex items-center justify-center">
                                   {Object.keys(rowActions).map((key, idx) => {
                                      return (
                                         <TooltipProvider key={idx}>
                                            <Tooltip>
                                               <TooltipTrigger asChild>
                                                  <Button
                                                     variant="ghost"
                                                     size="icon"
                                                     className="h-5 w-8"
                                                     disabled={
                                                        rowActions[key].disabled
                                                           ? rowActions[
                                                                key
                                                             ].disabled(
                                                                data[index]
                                                                   .id as string,
                                                                data[
                                                                   index
                                                                ] as ModelData<ModelConfig>
                                                             )
                                                           : false
                                                     }
                                                     onClick={() => {
                                                        rowActions[key].onClick(
                                                           data[index]
                                                              .id as string,
                                                           data[
                                                              index
                                                           ] as ModelData<ModelConfig>
                                                        )
                                                     }}
                                                  >
                                                     {rowActions[key].icon}
                                                  </Button>
                                               </TooltipTrigger>
                                               <TooltipContent>
                                                  <p>{rowActions[key].label}</p>
                                               </TooltipContent>
                                            </Tooltip>
                                         </TooltipProvider>
                                      )
                                   })}
                                </div>
                             </TableCell>
                          )}
                       </TableRow>
                    ))}
            </TableBody>
         </Table>
      </div>
   )
}

export default DataTableContent
