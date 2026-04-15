import { ReactElement, useLayoutEffect } from 'react'
import { CrudLayout } from './crud-layout'
import { Button } from '@/components/ui/button'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ModelConfig } from '../../types'
import { CrudList } from './crud-list'
import { Card, CardContent } from '@/components/ui/card'
import { PlusIcon } from 'lucide-react'
import { CrudController } from '../..'
import { Can } from '@/components/can'
import { useAuth } from '@/contexts/auth.context'
import { DEFAULT_FILTERS, Filters } from '../datatable/data-table'
import { format } from 'date-fns'

interface CrudListPageProps {
   children: ReactElement<unknown, CrudController>
   model: ModelConfig
   beforeComponent?: React.ReactNode
   orderBy?: {
      sort: string
      order: 'asc' | 'desc'
   }
   pageSize?: number
}

const CrudListPage = ({
   children,
   model,
   beforeComponent,
   orderBy,
   pageSize,
}: CrudListPageProps) => {
   const navigate = useNavigate()
   const { hasPermission } = useAuth()
   const [searchParams, setSearchParams] = useSearchParams()

   const canView = hasPermission(model.route, 'view')

   useLayoutEffect(() => {
      if (!canView) {
         return navigate(`/app/home`)
      }
   }, [])

   if (!canView) {
      return null
   }

   const createNewRegister = (
      <Can route={model.route} permission="create">
         <Button className="px-4" asChild>
            <Link to={`/app/${model.route}/create`}>
               <PlusIcon />
               Novo registro
            </Link>
         </Button>
      </Can>
   )

   const handleEdit = (id: string) => {
      navigate(`/app/${model.route}/${id}/edit`)
   }

   function onRefresh(filters: Filters) {
      const newParams = new URLSearchParams(searchParams)

      if (filters.search) {
         newParams.set('q', filters.search)
      } else {
         newParams.delete('q')
      }

      if (
         filters.currentPage &&
         filters.currentPage != DEFAULT_FILTERS.currentPage
      ) {
         newParams.set('_page', filters.currentPage.toString())
      } else {
         newParams.delete('_page')
      }

      if (filters.pageSize && filters.pageSize != DEFAULT_FILTERS.pageSize) {
         newParams.set('_size', filters.pageSize.toString())
      } else {
         newParams.delete('_size')
      }

      if (filters.tableFilters) {
         Object.keys(filters.tableFilters).forEach((key) => {
            if (filters.tableFilters && filters.tableFilters[key]) {
               const value = filters.tableFilters[key]

               if (value instanceof Date) {
                  newParams.set(`${key}`, format(value, 'yyyy-MM-dd'))
               } else if (typeof value === 'object') {
                  newParams.set(
                     `${key}`,
                     (value as { id: number }).id.toString()
                  )
                  newParams.set(
                     `${key}_label`,
                     (value as { label: string }).label
                  )
               } else {
                  newParams.set(`${key}`, value.toString())
               }
            } else {
               newParams.delete(`${key}`)
               newParams.delete(`${key}_label`)
            }
         })

         if (Object.keys(filters.tableFilters).length === 0) {
            Object.keys(model.fields).forEach((key) => {
               newParams.delete(`${key}`)
               newParams.delete(`${key}_label`)
            })
         }
      } else {
         Object.keys(model.fields).forEach((key) => {
            newParams.delete(`${key}`)
            newParams.delete(`${key}_label`)
         })
      }

      setSearchParams(newParams)
   }

   const filters: Filters = {
      search: searchParams.get('q') || '',
      currentPage: parseInt(
         searchParams.get('_page') || DEFAULT_FILTERS.currentPage.toString()
      ),
      pageSize: parseInt(
         searchParams.get('_size') || DEFAULT_FILTERS.pageSize.toString()
      ),
      tableFilters: Object.fromEntries(
         Array.from(searchParams.entries())
            .filter(
               ([key]: [string, string]) =>
                  !key.startsWith('_') &&
                  Object.keys(model.fields).includes(key)
            )
            .map(([key, value]) => {
               if (searchParams.get(`${key}_label`)) {
                  return [
                     key,
                     {
                        id: !isNaN(Number(value)) ? Number(value) : value,
                        label: searchParams.get(`${key}_label`),
                     },
                  ]
               }
               if (model.fields[key].type === 'number') {
                  return [key, Number(value)]
               }

               return [key, value]
            })
      ),
   }

   if (orderBy) {
      filters.sort = orderBy.sort
      filters.order = orderBy.order
   }

   if (pageSize) {
      filters.pageSize = pageSize
   }

   return (
      <CrudLayout
         title={model.label}
         actions={model.settings.create ? createNewRegister : undefined}
      >
         {beforeComponent}
         <Card>
            <CardContent className="p-4 pt-6">
               <CrudList
                  model={model}
                  onEdit={handleEdit}
                  onRefresh={onRefresh}
                  filters={filters}
               >
                  {children}
               </CrudList>
            </CardContent>
         </Card>
      </CrudLayout>
   )
}

export { CrudListPage }
