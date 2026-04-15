import React, { createContext, useContext } from 'react'
import { AxiosInstance } from 'axios'

type CrudContextType = {
   api: AxiosInstance
}

const CrudContext = createContext<CrudContextType | undefined>(undefined)

interface CrudProviderProps {
   api: AxiosInstance
   children: React.ReactNode
}

export const CrudProvider = ({ api, children }: CrudProviderProps) => {
   return (
      <CrudContext.Provider value={{ api }}>{children}</CrudContext.Provider>
   )
}

export const useCrud = (): CrudContextType => {
   const context = useContext(CrudContext)

   if (!context) {
      throw new Error(
         'Crud context not found. Make sure to wrap your application with <CrudProvider>'
      )
   }

   return context
}
