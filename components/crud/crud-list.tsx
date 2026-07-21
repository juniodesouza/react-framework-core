import {
   createContext,
   ReactElement,
   ReactNode,
   useContext,
   useLayoutEffect,
   useRef,
   useState,
} from 'react'
import { ModelConfig, ModelData, ReferencesTypes } from '../../types'
import DataTable, {
   DataTableAction,
   DataTableActions,
   DataTableRowAction,
   DataTableRowActions,
   Filters,
   OnRefreshTable,
} from '../datatable/data-table'
import { LoaderCircleIcon, Pencil, Trash2 } from 'lucide-react'
import {
   AlertDialog,
   AlertDialogCancel,
   AlertDialogContent,
   AlertDialogDescription,
   AlertDialogFooter,
   AlertDialogHeader,
   AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { handleApiError } from '../../helpers/api-error-handler'
import { toast } from '@/hooks/use-toast'
import { CrudController } from '../..'
import { useMediator } from '@/lib/fw/hooks/use-mediator'
import { useDelete } from '../../hooks/use-delete'
import { useAuth } from '@/contexts/auth.context'
import { useFieldFormatter } from '../../hooks/use-field-formatter'

const DEFAULT_DELETE_DIALOG_TITLE = 'Deseja realmente excluir?'
const DEFAULT_DELETE_DIALOG_DESCRIPTION =
   'A exclusão deste registro é permanente e não poderá ser revertida. Deseja continuar?'

export type DeleteDialogContent = {
   title?: string
   description?: ReactNode
}

type CrudListContextType<T extends ModelConfig = ModelConfig> =
   | {
        onRefreshTable: (callback: OnRefreshTable) => void
        refreshTable: () => void
        setOpenFilter: (open: boolean) => void
        onRefetchTable: (callback: () => void) => void
        setTableAction: (name: string, action: DataTableAction) => void
        setTableActionsStyle: (style: 'inline' | 'collapse') => void
        setRowActionsStyle: (style: 'inline' | 'collapse') => void
        setTableRowAction: (name: string, action: DataTableRowAction<T>) => void
        setFieldFormatter: <
           K extends keyof T['fields'],
           U extends ReferencesTypes[T['fields'][K]['type']] | null,
        >(
           fieldName: K,
           callback: (props: {
              value: U
              field: T['fields'][K]
              rowData: ModelData<T>
           }) => React.ReactNode
        ) => void
        setFilterAutoCompleteDependency: <
           K extends keyof T['fields'],
           F extends keyof T['fields'],
           U extends ReferencesTypes[T['fields'][K]['type']] | null,
        >(
           field: K,
           callback: (data: Record<F, U>) => Record<string, unknown>
        ) => void
        setDeleteDialogContent: (content: DeleteDialogContent) => void
        onAfterDelete: (callback: (deletedId: string) => void) => void
     }
   | undefined

const CrudListContext = createContext<CrudListContextType>(undefined)

interface CrudListProps {
   children: ReactElement<unknown, CrudController>
   model: ModelConfig
   onEdit: (id: string) => void
   onRefresh: (filters: Filters) => void
   filters: Filters
}

const CrudList = <T extends ModelConfig>({
   children,
   model,
   onEdit,
   onRefresh,
   filters,
}: CrudListProps) => {
   const { hasPermission } = useAuth()
   const { setFieldFormatter, formatters } = useFieldFormatter()

   const onRefreshTableRef = useRef<OnRefreshTable>()
   const onRefetchTableRef = useRef<() => void>()
   const onAfterDeleteRef = useRef<(deletedId: string) => void>()
   const dataTableRef = useRef<{
      refresh: () => void
      setOpenFilter: (open: boolean) => void
   }>(null)

   const filterAutoCompleteDependenciesRef = useRef<{
      [key: string]: (data: Record<string, unknown>) => Record<string, unknown>
   }>({})

   const [openAlert, setOpenAlert] = useState<boolean>(false)
   const [id, setId] = useState<string>('')
   const [deleteDialogContent, setDeleteDialogContentState] =
      useState<DeleteDialogContent>({
         title: DEFAULT_DELETE_DIALOG_TITLE,
         description: DEFAULT_DELETE_DIALOG_DESCRIPTION,
      })

   const [tableActions, setTableActions] = useState<DataTableActions>({})
   const [tableActionsStyle, setTableActionsStyle] = useState<
      'inline' | 'collapse'
   >('inline')
   const [rowActions, setRowActions] = useState<DataTableRowActions>({})
   const [rowActionsStyle, setRowActionsStyle] = useState<
      'inline' | 'collapse'
   >('collapse')
   const [isDeleting, setIsDeleting] = useState<boolean>(false)

   useMediator(`refresh-table:${model.route}`, () => {
      dataTableRef.current?.refresh()
   })

   const deleteMutation = useDelete(model.route)

   function onRefreshTable(callback: OnRefreshTable) {
      onRefreshTableRef.current = callback
   }

   function onRefetchTable(callback: () => void) {
      onRefetchTableRef.current = callback
   }

   function refreshTable() {
      dataTableRef.current?.refresh()
   }

   function setOpenFilter(open: boolean) {
      dataTableRef.current?.setOpenFilter(open)
   }

   function setTableAction(name: string, action: DataTableAction) {
      if (!hasPermission(model.route, name)) {
         return
      }

      setTableActions((prevActions) => ({
         ...{ [name]: action },
         ...prevActions,
      }))
   }

   function setTableRowAction(name: string, action: DataTableRowAction) {
      if (!hasPermission(model.route, name)) {
         return
      }

      setRowActions((prevActions) => ({
         ...{ [name]: action },
         ...prevActions,
      }))
   }

   function setFilterAutoCompleteDependency<
      K extends keyof T['fields'],
      F extends keyof T['fields'],
      U extends ReferencesTypes[T['fields'][K]['type']] | null,
   >(field: K, callback: (data: Record<F, U>) => Record<string, unknown>) {
      filterAutoCompleteDependenciesRef.current[field as string] = (
         data: Record<string, unknown>
      ) => callback(data as Record<F, U>)
   }

   function setDeleteDialogContent(content: DeleteDialogContent) {
      setDeleteDialogContentState((prev) => ({ ...prev, ...content }))
   }

   function onAfterDelete(callback: (deletedId: string) => void) {
      onAfterDeleteRef.current = callback
   }

   const handleRefreshTable: OnRefreshTable = (table) => {
      onRefresh({
         search: table.search,
         currentPage: table.currentPage,
         pageSize: table.pageSize,
         tableFilters: table.tableFilters,
      })

      if (onRefreshTableRef.current) {
         onRefreshTableRef.current(table)
      }
   }

   const handleOnRefetchTable = () => {
      if (onRefetchTableRef.current) {
         onRefetchTableRef.current()
      }
   }

   const handleDelete = async () => {
      try {
         setIsDeleting(true)

         await deleteMutation.mutateAsync(id)

         setId('')
         setOpenAlert(false)

         refreshTable()

         onAfterDeleteRef.current?.(id)

         toast({
            description: 'Registro excluído com sucesso',
            variant: 'success',
         })
      } catch (error) {
         handleApiError(error)
      } finally {
         setTimeout(() => {
            setIsDeleting(false)
         }, 200)
      }
   }

   useLayoutEffect(() => {
      if (model.settings.delete && hasPermission(model.route, 'delete')) {
         setTableRowAction('delete', {
            icon: <Trash2 className="text-destructive" />,
            label: 'Excluir',
            onClick: (id: string) => {
               setOpenAlert(true)
               setId(id)
            },
         })
      }

      if (model.settings.edit && hasPermission(model.route, 'edit')) {
         setTableRowAction('edit', {
            icon: <Pencil />,
            label: 'Editar',
            onClick: (id: string) => {
               onEdit(id)
            },
         })
      }

      // if (
      //    hasPermission(model.route, 'view') &&
      //    !hasPermission(model.route, 'edit')
      // ) {
      //    setTableRowAction('view', {
      //       icon: <Eye />,
      //       label: 'Visualizar',
      //       onClick: (id: string) => {
      //          onEdit(id)
      //       },
      //    })
      // }
   }, [])

   const contextValue: CrudListContextType = {
      onRefreshTable,
      refreshTable,
      setOpenFilter,
      onRefetchTable,
      setTableAction,
      setTableActionsStyle,
      setRowActionsStyle,
      setTableRowAction,
      setFieldFormatter: (fieldName, callback) => {
         setFieldFormatter(
            fieldName as string,
            callback as (props: {
               value: unknown
               field: unknown
               rowData: unknown
            }) => React.ReactNode
         )
      },
      setFilterAutoCompleteDependency,
      setDeleteDialogContent,
      onAfterDelete,
   }

   return (
      <CrudListContext.Provider value={contextValue}>
         <DataTable
            ref={dataTableRef}
            fields={model.fields}
            route={model.route}
            filters={filters}
            tableActions={
               Object.keys(tableActions).length > 0 ? tableActions : undefined
            }
            tableActionsStyle={tableActionsStyle}
            rowActions={
               Object.keys(rowActions).length > 0 ? rowActions : undefined
            }
            rowActionsStyle={rowActionsStyle}
            onRefreshTable={handleRefreshTable}
            onRefetchTable={handleOnRefetchTable}
            fieldFormatters={formatters}
            filterAutoCompleteDependencies={
               filterAutoCompleteDependenciesRef.current
            }
         />
         {children}
         <AlertDialog open={openAlert} onOpenChange={setOpenAlert}>
            <AlertDialogContent>
               <AlertDialogHeader>
                  <AlertDialogTitle>
                     {deleteDialogContent.title}
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                     {deleteDialogContent.description}
                  </AlertDialogDescription>
               </AlertDialogHeader>
               <AlertDialogFooter>
                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                  <Button
                     onClick={handleDelete}
                     variant={'destructive'}
                     disabled={isDeleting}
                  >
                     {isDeleting && (
                        <LoaderCircleIcon className="h-4 w-4 animate-spin" />
                     )}
                     Excluir
                  </Button>
               </AlertDialogFooter>
            </AlertDialogContent>
         </AlertDialog>
      </CrudListContext.Provider>
   )
}

const useCrudList = <T extends ModelConfig>(model: T) => {
   const context = useContext(CrudListContext) as CrudListContextType<
      typeof model
   >
   if (!context) {
      throw new Error('useCrudList must be used within a CrudListProvider')
   }
   return context
}

export { CrudList, useCrudList }
