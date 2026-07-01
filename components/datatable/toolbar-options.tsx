import { Button } from '@/components/ui/button'
import { useContext, cloneElement } from 'react'
import { DataTableContext, useDataTable } from './data-table'
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { MoreVertical } from 'lucide-react'

const DataTableToolbarOptions = () => {
   const context = useContext(DataTableContext)

   if (context === null)
      throw new Error(
         '`DataTableToolbarOptions` must be used within `DataTable`'
      )

   const { tableActions, tableActionsStyle } = useDataTable()

   if (!tableActions) return null

   if (tableActionsStyle === 'collapse') {
      return (
         <div className="relative flex items-center">
            <DropdownMenu>
               <DropdownMenuTrigger asChild>
                  <Button
                     variant="ghost"
                     size="icon"
                     className="h-8 border border-dashed text-xs"
                  >
                     <MoreVertical className="size-4" />
                  </Button>
               </DropdownMenuTrigger>
               <DropdownMenuContent align="end" className="min-w-40">
                  {Object.keys(tableActions).map((key) => {
                     const action = tableActions[key]
                     return (
                        <DropdownMenuItem
                           key={key}
                           onClick={action.onClick}
                           className="cursor-pointer p-2"
                        >
                           {action.icon}
                           {action.label}
                        </DropdownMenuItem>
                     )
                  })}
               </DropdownMenuContent>
            </DropdownMenu>
         </div>
      )
   }

   return (
      <div
         className="ml-2 flex items-center gap-2"
         data-testid="datatable-toolbar-options"
      >
         {Object.keys(tableActions).map((key) => (
            <Button
               key={key}
               variant="ghost"
               className="h-8 border border-dashed text-xs"
               onClick={() => tableActions[key].onClick()}
            >
               {cloneElement(tableActions[key].icon, {
                  className: 'mr-1',
                  size: 14,
               })}
               <span>{tableActions[key].label}</span>
            </Button>
         ))}
      </div>
   )
}

export default DataTableToolbarOptions
