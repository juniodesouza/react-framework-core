import {
   createContext,
   forwardRef,
   useContext,
   useEffect,
   useImperativeHandle,
   useMemo,
   useState,
} from 'react'
import { Fields, ModelConfig, ModelData } from '../../types'
import DataTableContent from './content'
import DataTablePagination from './pagination'
import DataTableToolbar from './toolbar'
import { handleApiError } from '../../helpers/api-error-handler'
import { useFetch } from '../../hooks/use-fetch'
import { AutoCompleteDependencyCallback } from '../crud/crud-form.context'

const DEFAULT_FILTERS: Filters = {
   search: '',
   currentPage: 1,
   pageSize: 15,
} as const

type TableData = Array<{ [key: string]: unknown }>

type FieldFormatterCallback = (props: {
   value: unknown
   field: unknown
   rowData: unknown
}) => React.ReactNode

type DataTableContextType = {
   isLoading: boolean
   data: TableData
   search: string
   currentPage: number
   pageSize: number
   totalRecords: number
   totalPages: number
   fields: Fields
   tableActions?: DataTableActions
   tableActionsStyle?: 'inline' | 'collapse'
   rowActions?: DataTableRowActions
   rowActionsStyle?: 'inline' | 'collapse'
   fieldFormatters?: { [fieldName: string]: FieldFormatterCallback }
   filterAutoCompleteDependencies?: {
      [key: string]: AutoCompleteDependencyCallback
   }
   refresh?: () => void
   setSearch: (search: string) => void
   setCurrentPage: (page: number) => void
   setPageSize: (size: number) => void
   route: string
   tableFilters: Record<string, unknown>
   setTableFilters: (filters: Record<string, unknown>) => void
   openFilter: boolean
   setOpenFilter: (open: boolean) => void
   // setTableActionsStyle: (style: 'inline' | 'collapse') => void
}

const DataTableContext = createContext<DataTableContextType>({
   isLoading: false,
   data: [],
   search: DEFAULT_FILTERS.search,
   currentPage: DEFAULT_FILTERS.currentPage,
   pageSize: DEFAULT_FILTERS.pageSize,
   totalRecords: 0,
   totalPages: 0,
   fields: {},
   tableActions: {},
   tableActionsStyle: 'inline',
   rowActions: {},
   rowActionsStyle: 'collapse',
   fieldFormatters: {},
   filterAutoCompleteDependencies: {},
   setSearch: () => {},
   setCurrentPage: () => {},
   setPageSize: () => {},
   route: '',
   tableFilters: {},
   setTableFilters: () => {},
   openFilter: false,
   setOpenFilter: () => {},
})

type OnRefreshTable = (
   table: Pick<
      DataTableContextType,
      | 'data'
      | 'currentPage'
      | 'pageSize'
      | 'search'
      | 'totalRecords'
      | 'totalPages'
      | 'tableFilters'
   >
) => void

type DataTableAction = {
   icon: JSX.Element
   label: string
   onClick: () => void
}

type DataTableActions = {
   [key: string]: DataTableAction
}

type DataTableRowAction<T extends ModelConfig = ModelConfig> = {
   icon: JSX.Element
   label: string
   disabled?: (id: string, data: ModelData<T>) => boolean
   onClick: (id: string, data: ModelData<T>) => void
}

type DataTableRowActions = {
   [key: string]: DataTableRowAction
}

type Filters = {
   search: string
   currentPage: number
   pageSize: number
   sort?: string
   order?: 'asc' | 'desc'
   where?: Record<string, unknown>
   tableFilters?: Record<string, unknown>
}

interface DataTableProps {
   fields: Fields
   route: string
   filters?: Filters
   tableActions?: DataTableActions
   tableActionsStyle?: 'inline' | 'collapse'
   rowActions?: DataTableRowActions
   rowActionsStyle?: 'inline' | 'collapse'
   fieldFormatters?: { [fieldName: string]: FieldFormatterCallback }
   filterAutoCompleteDependencies?: {
      [key: string]: AutoCompleteDependencyCallback
   }
   onRefreshTable?: OnRefreshTable
   onRefetchTable?: () => void
}

const DataTable = forwardRef(
   (
      {
         fields,
         route,
         filters = DEFAULT_FILTERS,
         tableActions,
         tableActionsStyle,
         rowActions,
         rowActionsStyle,
         fieldFormatters,
         filterAutoCompleteDependencies,
         onRefreshTable,
         onRefetchTable,
      }: DataTableProps,
      ref
   ) => {
      const [data, setData] = useState<TableData>([])
      const [search, setSearch] = useState<string>(filters.search)
      const [currentPage, setCurrentPage] = useState<number>(filters.currentPage)
      const [pageSize, setPageSize] = useState<number>(filters.pageSize)
      const [totalRecords, setTotalRecords] = useState<number>(0)
      const [totalPages, setTotalPages] = useState<number>(0)
      const [tableFilters, setTableFilters] = useState<Record<string, unknown>>(
         filters.tableFilters || {}
      )
      const [isLoading, setIsLoading] = useState<boolean>(true)
      const [openFilter, setOpenFilter] = useState<boolean>(false)

      const searchFields = Object.keys(fields)
         .filter(
            (key) =>
               'search' in fields[key].config &&
               // eslint-disable-next-line @typescript-eslint/no-explicit-any
               (fields[key].config as any).search
         )
         .map((key) => key)
         .join(',')

      const whereFilter = useMemo(() => {
         const where: Record<string, unknown> = filters.where ? structuredClone(filters.where) : {}

         Object.keys(tableFilters).forEach((key) => {
            if (
               tableFilters[key] !== null &&
               tableFilters[key] !== undefined &&
               tableFilters[key] !== ''
            ) {
               if (fields[key].type == 'autocomplete') {
                  where[key] = (tableFilters[key] as { id: number }).id
               } else if (fields[key].type == 'string') {
                  where[key] = `%${tableFilters[key]}%`
               } else {
                  where[key] = tableFilters[key]
               }
            }
         })

         if (Object.keys(where).length === 0) {
            return undefined
         }

         return JSON.stringify(where)
      }, [tableFilters, filters.where, fields])

      const {
         data: response,
         isFetching,
         isError,
         error,
         refetch,
      } = useFetch(route, {
         params: {
            page: currentPage,
            size: pageSize,
            search,
            searchFields: searchFields || undefined,
            sort: filters.sort || undefined,
            order: filters.order || undefined,
            filters: whereFilter,
         },
      })

      useEffect(() => {
         if (isFetching) {
            setIsLoading(true)
         } else {
            setTimeout(() => {
               setIsLoading(false)
            }, 150)
         }
      }, [isFetching])

      useEffect(() => {
         if (response) {
            setData(response.data)
            setTotalRecords(response.total)
            setTotalPages(response.totalPages)
         }
      }, [response])

      useEffect(() => {
         if (isError) {
            handleApiError(error)
         }
      }, [isError, error])

      const refresh = () => {
         refetch()
         if (typeof onRefetchTable === 'function') {
            onRefetchTable()
         }
      }

      useEffect(() => {
         if (typeof onRefreshTable === 'function') {
            onRefreshTable({
               data,
               currentPage,
               pageSize,
               search,
               totalRecords,
               totalPages,
               tableFilters,
            })
         }
      }, [data])

      useEffect(() => {
         setCurrentPage(1)
      }, [search])

      useImperativeHandle(ref, () => ({
         refresh,
         setOpenFilter,
      }))

      const table: DataTableContextType = {
         isLoading,
         data,
         search,
         currentPage,
         pageSize,
         totalRecords,
         totalPages,
         fields,
         tableActions,
         tableActionsStyle,
         rowActions,
         rowActionsStyle,
         fieldFormatters,
         filterAutoCompleteDependencies,
         refresh,
         setSearch,
         setCurrentPage,
         setPageSize,
         route,
         tableFilters,
         setTableFilters,
         openFilter,
         setOpenFilter,
      }

      return (
         <DataTableContext.Provider value={table}>
            <DataTableToolbar />
            <DataTableContent />
            <DataTablePagination />
         </DataTableContext.Provider>
      )
   }
)

const useDataTable = () => {
   const context = useContext(DataTableContext)

   if (context === undefined) throw new Error('useDataTable must be used within DataTable')

   return context
}

export default DataTable
export { useDataTable, DataTableContext, DEFAULT_FILTERS }
export type {
   OnRefreshTable,
   DataTableAction,
   DataTableActions,
   DataTableRowAction,
   DataTableRowActions,
   Filters,
}
