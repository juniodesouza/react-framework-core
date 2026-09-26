import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
} from '@/components/ui/table'
import { Field, ModelConfig, ModelData } from '../../types'
import { DataTableContext, DataTableRowActions, useDataTable } from './data-table'
import { Skeleton } from '@/components/ui/skeleton'
import { useContext } from 'react'
import { Button } from '@/components/ui/button'
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { MoreVertical } from 'lucide-react'
import { format } from 'date-fns'
import { formatCurrency } from '@/lib/utils'
import { formatStoredAddress } from '../address-dialog'

const formatDataTable = (
   field: Field,
   value: unknown,
   rowData: unknown,
   customFormatter?: (props: { value: unknown; field: Field; rowData: unknown }) => React.ReactNode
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
      const floatValue = (value as number).toFixed(field.config.decimalPlaces).replace('.', ',')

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
         value !== null &&
         typeof value === 'object' &&
         (value as { label: string })?.label !== null
      ) {
         return (value as { label: string }).label
      }
   }

   if (
      field.type == 'string' &&
      'inputType' in field.config &&
      (field.config.inputType === 'googleAddress' || field.config.inputType === 'address')
   ) {
      return formatStoredAddress(typeof value === 'string' ? value : null)
   }

   if ('inputType' in field.config && field.config.inputType === 'multilanguage') {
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

type RowActionsCellProps = {
   rowData: { [key: string]: unknown }
   rowActions: DataTableRowActions
   style: 'inline' | 'collapse'
}

const RowActionsCell = ({ rowData, rowActions, style }: RowActionsCellProps) => {
   const id = rowData.id as string
   const modelData = rowData as ModelData<ModelConfig>

   const isDisabled = (key: string) =>
      rowActions[key].disabled ? rowActions[key].disabled!(id, modelData) : false

   const handleClick = (key: string) => {
      rowActions[key].onClick(id, modelData)
   }

   const visibleActionKeys = Object.keys(rowActions).filter((key) => !isDisabled(key))

   if (style === 'collapse') {
      if (visibleActionKeys.length === 0) return null

      return (
         <div className="flex items-center justify-center">
            <DropdownMenu>
               <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                     <MoreVertical className="size-4" />
                  </Button>
               </DropdownMenuTrigger>
               <DropdownMenuContent align="end" className="min-w-40">
                  {visibleActionKeys.map((key) => (
                     <DropdownMenuItem
                        key={key}
                        onClick={() => handleClick(key)}
                        className="flex cursor-pointer items-center gap-2 p-2"
                     >
                        {rowActions[key].icon}
                        {rowActions[key].label}
                     </DropdownMenuItem>
                  ))}
               </DropdownMenuContent>
            </DropdownMenu>
         </div>
      )
   }

   return (
      <div className="flex items-center justify-center">
         {Object.keys(rowActions).map((key, idx) => (
            <TooltipProvider key={idx}>
               <Tooltip>
                  <TooltipTrigger asChild>
                     <Button
                        variant="ghost"
                        size="icon"
                        className="h-5 w-8"
                        disabled={isDisabled(key)}
                        onClick={() => handleClick(key)}
                     >
                        {rowActions[key].icon}
                     </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                     <p>{rowActions[key].label}</p>
                  </TooltipContent>
               </Tooltip>
            </TooltipProvider>
         ))}
      </div>
   )
}

const DataTableContent = () => {
   const context = useContext(DataTableContext)

   if (context === null) throw new Error('`DataTableContent` must be used within `DataTable`')

   const { isLoading, data, fields, rowActions, rowActionsStyle, fieldFormatters } = useDataTable()

   return (
      <div data-testid="datatable-content" className="my-3 rounded-md border">
         <Table>
            <TableHeader>
               <TableRow className="bg-muted/40">
                  {Object.keys(fields).map((key, idx) => {
                     if (fields[key].config.list) {
                        return (
                           <TableHead data-column={key} key={idx}>
                              {fields[key].label}
                           </TableHead>
                        )
                     }
                  })}
                  {rowActions && (
                     <TableHead data-column="actions" className="w-[7%] text-center">
                        Ações
                     </TableHead>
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
                                   <TableCell data-column={key} key={idx}>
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
                             <TableCell data-column="actions">
                                <RowActionsCell
                                   rowData={rowData}
                                   rowActions={rowActions}
                                   style={rowActionsStyle ?? 'collapse'}
                                />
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
