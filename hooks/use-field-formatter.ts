import { useCallback, useRef } from 'react'
import { ModelConfig, ModelData, ReferencesTypes } from '../types'

type FieldFormatterCallback<T extends ModelConfig = ModelConfig> = <
   K extends keyof T['fields'],
   U extends ReferencesTypes[T['fields'][K]['type']] | null,
>(props: {
   value: U
   field: T['fields'][K]
   rowData: ModelData<T>
}) => React.ReactNode

interface FieldFormatters {
   [fieldName: string]: (props: {
      value: unknown
      field: unknown
      rowData: unknown
   }) => React.ReactNode
}

export const useFieldFormatter = () => {
   const formattersRef = useRef<FieldFormatters>({})

   const setFieldFormatter = useCallback(
      <T extends ModelConfig = ModelConfig>(
         fieldName: string,
         callback: FieldFormatterCallback<T>
      ) => {
         formattersRef.current[fieldName] = callback as (props: {
            value: unknown
            field: unknown
            rowData: unknown
         }) => React.ReactNode
      },
      []
   )

   const getFieldFormatter = useCallback(
      (fieldName: string): FieldFormatterCallback | undefined => {
         return formattersRef.current[fieldName]
      },
      []
   )

   const clearFieldFormatter = useCallback((fieldName: string) => {
      delete formattersRef.current[fieldName]
   }, [])

   const clearAllFormatters = useCallback(() => {
      formattersRef.current = {}
   }, [])

   return {
      setFieldFormatter,
      getFieldFormatter,
      clearFieldFormatter,
      clearAllFormatters,
      formatters: formattersRef.current,
   }
}
