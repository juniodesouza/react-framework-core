import { Button } from '@/components/ui/button'
import { useContext, cloneElement } from 'react'
import { DataTableContext, useDataTable } from './data-table'

const DataTableToolbarOptions = () => {
   const context = useContext(DataTableContext)

   if (context === null)
      throw new Error(
         '`DataTableToolbarOptions` must be used within `DataTable`'
      )

   const { tableActions } = useDataTable()

   if (!tableActions) return null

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
