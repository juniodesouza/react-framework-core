import { Button } from '@/components/ui/button'
import { useContext } from 'react'
import { DataTableContext, useDataTable } from './data-table'
import { RefreshCcwIcon } from 'lucide-react'

const DataTableToolbarRefresh = () => {
   const context = useContext(DataTableContext)

   if (context === null)
      throw new Error(
         '`DataTableToolbarRefresh` must be used within `DataTable`'
      )

   const { refresh } = useDataTable()

   return (
      <div
         className="ml-2 flex items-center gap-2"
         data-testid="datatable-toolbar-refresh"
      >
         <Button
            variant="ghost"
            className="h-8 border border-dashed text-xs"
            onClick={() => {
               refresh?.()
            }}
         >
            <RefreshCcwIcon className="mr-1" size={14} />
            <span>Atualizar</span>
         </Button>
      </div>
   )
}

export default DataTableToolbarRefresh
