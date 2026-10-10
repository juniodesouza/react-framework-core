import { createContext, useContext, useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CrudHeader } from './crud-header'

type PageAction = {
   icon?: JSX.Element
   label: string
   className?: string
   onClick: () => void
}

type PageActions = Record<string, PageAction>

type CrudLayoutContexType =
   | {
        setDescription: (description: string) => void
        setTitle: (title: string) => void
        setPageAction: (name: string, action: PageAction) => void
        removePageAction: (name: string) => void
     }
   | undefined

const CrudLayoutContext = createContext<CrudLayoutContexType>(undefined)

interface CrudLayoutProps {
   children: React.ReactNode
   title: string
   actions?: JSX.Element
}

const CrudLayout = ({ children, title, actions }: CrudLayoutProps) => {
   const [description, setDescription] = useState<string | ''>('')
   const [titleLayout, setTitle] = useState<string>(title)
   const [pageActions, setPageActions] = useState<PageActions>({})

   function setPageAction(name: string, action: PageAction) {
      setPageActions((prevActions) => ({
         ...{ [name]: action },
         ...prevActions,
      }))
   }

   function removePageAction(name: string) {
      setPageActions((prevActions) =>
         Object.fromEntries(Object.entries(prevActions).filter(([key]) => key !== name))
      )
   }

   const contextValue: CrudLayoutContexType = {
      setDescription,
      setTitle,
      setPageAction,
      removePageAction,
   }

   const renderPageActions = () => {
      const actionKeys = Object.keys(pageActions)
      if (actionKeys.length === 0 && !actions) return undefined

      return (
         <div className="flex items-center gap-2.5">
            {actionKeys.map((key) => {
               const action = pageActions[key]
               return (
                  <Button
                     className={cn('h-9', action.className)}
                     key={key}
                     variant="outline"
                     onClick={action.onClick}
                  >
                     {action.icon}
                     {action.label}
                  </Button>
               )
            })}
            {actions}
         </div>
      )
   }

   return (
      <CrudLayoutContext.Provider value={contextValue}>
         <CrudHeader
            className="pt-6"
            title={titleLayout}
            description={description}
            actions={renderPageActions()}
         />
         {children}
      </CrudLayoutContext.Provider>
   )
}

const useCrudLayout = () => {
   const context = useContext(CrudLayoutContext)
   if (!context) {
      throw new Error('useCrudLayout must be used within a CrudlayoutProvider')
   }
   return context
}

export { CrudLayout, useCrudLayout }
export type { PageAction }
