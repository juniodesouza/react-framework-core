import { createContext, useContext } from 'react'
import { Language } from '../language-selector'

export type AutoCompleteDependencyCallback = (
   data: Record<string, unknown>
) => Record<string, unknown>

interface CrudFormContextType {
   getAutoCompleteDependency: (
      field: string
   ) => AutoCompleteDependencyCallback | undefined
   getValues: () => Record<string, unknown>
   language: Language
   setLanguage: (language: Language) => void
}

const CrudFormContext = createContext<CrudFormContextType | undefined>(
   undefined
)

const useCrudForm = () => {
   const context = useContext(CrudFormContext)
   if (!context) {
      throw new Error('useCrudForm must be used within a CrudFormProvider')
   }
   return context
}

export { CrudFormContext, useCrudForm }
export type { CrudFormContextType }
