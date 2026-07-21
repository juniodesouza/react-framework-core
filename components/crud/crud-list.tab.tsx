import { createContext, ReactElement, useContext, useState } from 'react'
import { ModelConfig } from '../../types'
import { CrudList } from './crud-list'
import { Button } from '@/components/ui/button'
import { CrudHeader } from './crud-header'
import {
   Sheet,
   SheetContent,
   SheetDescription,
   SheetTitle,
} from '@/components/ui/sheet'
import { CrudController, OnCompleteParams, useCrudEdit } from '../..'
import { mediator } from '@/lib/fw/services/mediator.service'
import { cn } from '@/lib/utils'
import { Can } from '@/components/can'
import { DEFAULT_FILTERS, Filters } from '../datatable/data-table'
import { PlusIcon } from 'lucide-react'

type CrudListTabContextType =
   | {
        setDescription: (description: string) => void
        onCancel: () => void
        onComplete: (params: OnCompleteParams) => void
        editId: string
        route: string
     }
   | undefined

const CrudListTabContext = createContext<CrudListTabContextType>(undefined)

interface CrudListTabProps {
   children: ReactElement<unknown, CrudController>
   model: ModelConfig
   form?: {
      component: ReactElement<unknown, CrudController>
      size?: 'md' | 'lg' | 'full'
   }
   orderBy?: {
      sort: string
      order: 'asc' | 'desc'
   }
   pageSize?: number
   where?: Record<keyof ModelConfig['fields'], unknown>
}

const CrudListTab = ({
   children,
   model,
   form,
   orderBy,
   pageSize,
   where,
}: CrudListTabProps) => {
   const [description, setDescription] = useState<string | ''>('')
   const [openForm, setOpenForm] = useState<boolean>(false)
   const [editId, setEditId] = useState<string>('')

   const { id } = useCrudEdit(model)
   const route = model.route.replace(':id', id as string)

   const onCancel = () => {
      setEditId('')
      setOpenForm(false)
   }

   const onComplete = ({ id, shoudKeepOnEdit }: OnCompleteParams) => {
      mediator.publish(`refresh-table:${route}`, {})

      if (shoudKeepOnEdit) {
         setEditId(id)
         setOpenForm(true)
      } else {
         setEditId('')
         setOpenForm(false)
      }
   }

   const contextValue: CrudListTabContextType = {
      setDescription,
      onCancel,
      onComplete,
      editId,
      route,
   }

   const handleNewRegister = () => {
      setEditId('')
      setOpenForm(true)
   }

   const handleEdit = (id: string) => {
      setEditId(id)
      setOpenForm(true)
   }

   if (form && !form.size) {
      form.size = 'md'
   }

   const createNewRegister = (
      <Can route={route} permission="create">
         <Button onClick={handleNewRegister} className="px-4">
            <PlusIcon />
            Novo registro
         </Button>
      </Can>
   )

   const actions =
      model.settings.create && form?.component ? createNewRegister : <></>

   const filters: Filters = {
      search: '',
      currentPage: parseInt(DEFAULT_FILTERS.currentPage.toString()),
      pageSize: parseInt(DEFAULT_FILTERS.pageSize.toString()),
   }

   if (orderBy) {
      filters.sort = orderBy.sort
      filters.order = orderBy.order
   }

   if (pageSize) {
      filters.pageSize = pageSize
   }

   if (where) {
      filters.where = where
   }

   if (!id) return null

   return (
      <CrudListTabContext.Provider value={contextValue}>
         <CrudHeader
            title={model.label}
            description={description}
            actions={actions}
         />
         <CrudList
            model={{
               ...model,
               route,
            }}
            onEdit={handleEdit}
            onRefresh={() => {}}
            filters={filters}
         >
            {children}
         </CrudList>
         {form?.component && (
            <Sheet open={openForm} onOpenChange={setOpenForm}>
               <SheetContent
                  className={cn(
                     'w-full p-0',
                     form.size === 'md' ? 'sm:max-w-screen-md' : '',
                     form.size === 'lg' ? 'sm:max-w-screen-lg' : '',
                     form.size === 'full' ? 'sm:max-w-screen' : ''
                  )}
               >
                  <SheetTitle></SheetTitle>
                  <SheetDescription></SheetDescription>
                  {form.component}
               </SheetContent>
            </Sheet>
         )}
      </CrudListTabContext.Provider>
   )
}

const useCrudListTab = () => {
   const context = useContext(CrudListTabContext)
   if (!context) {
      throw new Error(
         'useCrudListTab must be used within a CrudListTabProvider'
      )
   }
   return context
}

export { CrudListTab, useCrudListTab }
