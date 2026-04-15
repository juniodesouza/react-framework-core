import { createContext, ReactElement, useContext, useState } from 'react'
import { ModelConfig } from '../../types'
import { CrudHeader } from './crud-header'
import { CrudEdit, Tabs } from './crud-edit'
import { useCrudListTab } from './crud-list.tab'
import { CrudController } from '../..'

type CrudEditTabContextType =
   | {
        setDescription: (description: string) => void
     }
   | undefined

const CrudEditTabContext = createContext<CrudEditTabContextType>(undefined)

interface CrudEditTabProps {
   children: ReactElement<unknown, CrudController>
   model: ModelConfig
   tabs?: Tabs
}

const CrudEditTab = ({ children, model, tabs }: CrudEditTabProps) => {
   const [description, setDescription] = useState<string | ''>('')

   const contextValue: CrudEditTabContextType = {
      setDescription,
   }

   const { onCancel, onComplete, editId, route } = useCrudListTab()

   return (
      <CrudEditTabContext.Provider value={contextValue}>
         <div className="flex h-full w-full flex-col">
            <CrudHeader
               className="flex-none border-b bg-muted/50 p-6"
               title={model.label}
               description={
                  description
                     ? description
                     : editId
                       ? 'Altere as informações necessárias e clique em salvar.'
                       : 'Preencha as informações necessárias e clique em salvar.'
               }
            />
            <div className="flex-1 overflow-y-auto p-6">
               <CrudEdit
                  key={editId ?? 'create'}
                  id={editId}
                  model={{
                     ...model,
                     route,
                  }}
                  onCancel={onCancel}
                  onComplete={onComplete}
                  tabs={tabs}
               >
                  {children}
               </CrudEdit>
            </div>
         </div>
      </CrudEditTabContext.Provider>
   )
}

const useCrudEditTab = () => {
   const context = useContext(CrudEditTabContext)
   if (!context) {
      throw new Error(
         'useCrudEditTab must be used within a CrudEditTabProvider'
      )
   }
   return context
}

export { CrudEditTab, useCrudEditTab }
