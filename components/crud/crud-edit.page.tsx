import { ReactElement, useLayoutEffect } from 'react'
import { CrudEdit, OnCompleteParams, Tabs } from './crud-edit'
import { ModelConfig } from '../../types'
import { CrudLayout } from './crud-layout'
import { useNavigate, useParams } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { CrudController } from '../..'
import { useAuth } from '@/contexts/auth.context'

interface CrudEditPageProps {
   children: ReactElement<unknown, CrudController>
   model: ModelConfig
   tabs?: Tabs
}

const CrudEditPage = ({ children, model, tabs }: CrudEditPageProps) => {
   const navigate = useNavigate()
   const { id } = useParams()
   const { hasPermission } = useAuth()

   const canAccess = hasPermission(model.route, id ? 'view' : 'create')

   useLayoutEffect(() => {
      if (!canAccess) {
         navigate('/app/home')
      }
   }, [])

   if (!canAccess) {
      return null
   }

   const onCancel = () => {
      navigate(`/app/${model.route}`)
   }

   const onComplete = ({ id, shoudKeepOnEdit }: OnCompleteParams) => {
      if (shoudKeepOnEdit) {
         navigate(`/app/${model.route}/${id}/edit`)
      } else {
         navigate(`/app/${model.route}`)
      }
   }

   const renderCrudEdit = (
      <CrudEdit
         key={id ?? 'create'}
         model={model}
         id={id}
         onCancel={onCancel}
         onComplete={onComplete}
         tabs={tabs}
      >
         {children}
      </CrudEdit>
   )

   return (
      <CrudLayout title={model.label}>
         {tabs === undefined ? (
            <Card>
               <CardContent className="p-4 pt-6">{renderCrudEdit}</CardContent>
            </Card>
         ) : (
            <>{renderCrudEdit}</>
         )}
      </CrudLayout>
   )
}

export { CrudEditPage }
