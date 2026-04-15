import DataTableToolbarSearch from './toolbar-search'
import DataTableToolbarFilter from './toolbar-filter'
import DataTableToolbarOptions from './toolbar-options'
import { useContext } from 'react'
import { DataTableContext } from './data-table'
import DataTableToolbarFilterItems from './toolbar-filter-items'
import DataTableToolbarRefresh from './toolbar-refresh'

const DataTableToolbar = () => {
   const context = useContext(DataTableContext)

   if (context === null)
      throw new Error('`DataTableToolbar` must be used within `DataTable`')

   return (
      <div data-testid="datatable-toolbar">
         <div className="flex items-center">
            <div
               className="flex flex-1 items-center"
               data-testid="datatable-toolbar-search"
            >
               <DataTableToolbarSearch />
            </div>
            <DataTableToolbarOptions />
            <DataTableToolbarRefresh />
            <DataTableToolbarFilter />
         </div>
         <DataTableToolbarFilterItems />
      </div>
   )
}

export default DataTableToolbar
