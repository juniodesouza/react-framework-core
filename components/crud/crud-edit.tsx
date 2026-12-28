import { z } from 'zod'
import {
   useContext,
   useEffect,
   useState,
   createContext,
   useRef,
   ReactElement,
   ReactNode,
   useMemo,
} from 'react'
import {
   BooleanConfig,
   FieldConfig,
   Fields,
   ModelConfig,
   ReferencesTypes,
   SelectConfig,
} from '../../types'
import { CrudForm } from './crud-form'
import { UseFormReturn } from 'react-hook-form'
import { CrudTabs, Tabs } from './crud-tabs'
import { handleApiError } from '../../helpers/api-error-handler'
import { useToast } from '@/hooks/use-toast'
import { CrudController } from '../..'
import { useFetchById } from '../../hooks/use-fetch-by-id'
import { useUpsert } from '../../hooks/use-upsert'
import { useAuth } from '@/contexts/auth.context'

type FormType = 'create' | 'edit'

type AnyTypes = ReferencesTypes[keyof ReferencesTypes] | null

type CrudEditContextType<T extends ModelConfig = ModelConfig> =
   | {
        id: string | undefined
        getFormType: () => FormType
        getValues: <
           K extends keyof T['fields'],
           U extends ReferencesTypes[T['fields'][K]['type']] | null,
        >() => Record<K, U>
        setValue: <
           K extends keyof T['fields'],
           U extends ReferencesTypes[T['fields'][K]['type']] | null,
        >(
           field: K,
           value: U
        ) => void
        getValue: <
           K extends keyof T['fields'],
           U extends ReferencesTypes[T['fields'][K]['type']] | null,
        >(
           field: K
        ) => U
        onBeforeSave: <
           K extends keyof T['fields'],
           U extends ReferencesTypes[T['fields'][K]['type']] | null | undefined,
        >(
           callback: (data: Record<K, U>) => Promise<boolean>
        ) => void
        onAfterSave: (callback: () => Promise<boolean>) => void
        onCreateInit: (callback: () => void) => void
        onEditInit: (callback: () => void) => void
        onFieldChange: <
           K extends keyof T['fields'],
           U extends ReferencesTypes[T['fields'][K]['type']] | null,
        >(
           field: K,
           callback: (value: U) => void
        ) => void
        setFieldVisibility: <K extends keyof T['fields']>(field: K, value: boolean) => void
        setFieldLabel: <K extends keyof T['fields']>(field: K, value: string) => void
        setFieldConfig: <K extends keyof T['fields'], C extends T['fields'][K]['config']>(
           field: K,
           config: Partial<C>
        ) => void
        setAutoCompleteDependency: <
           K extends keyof T['fields'],
           F extends keyof T['fields'],
           U extends ReferencesTypes[T['fields'][K]['type']] | null,
        >(
           field: K,
           callback: (data: Record<F, U>) => Record<string, unknown>
        ) => void
        getFieldOptions: <K extends keyof T['fields']>(field: K) => SelectConfig['itens'] | null
        getFieldOption: <K extends keyof T['fields']>(
           field: K,
           value: string
        ) => { value: string; label: string } | null
        setTabConfig: <K extends keyof Tabs>(
           tab: K,
           config: Partial<{ disabled: boolean; hidden: boolean }>
        ) => void
        setShowButtonSubmit: (show: boolean) => void
        setShowButtonCancel: (show: boolean) => void
        setMainTabLabel: (label: string) => void
        setFormDivider: <K extends keyof T['fields']>(field: K, label: string) => void
        setAfterFieldComponent: <K extends keyof T['fields']>(
           field: K,
           component: ReactNode
        ) => void
        disableForm: () => void
        submit: () => void
        isSending: boolean
     }
   | undefined

const CrudEditContext = createContext<CrudEditContextType>(undefined)

type OnCompleteParams = {
   id: string
   shoudKeepOnEdit: boolean
}

interface CrudEditProps<T extends ModelConfig> {
   children: ReactElement<unknown, CrudController>
   model: T
   id?: string
   tabs?: Tabs
   onCancel?: () => void
   onComplete?: (params: OnCompleteParams) => void
}

const CrudEdit = <T extends ModelConfig>({
   children,
   model,
   id,
   tabs,
   onCancel,
   onComplete,
}: CrudEditProps<T>) => {
   const { toast } = useToast()
   const { hasPermission } = useAuth()

   const getInitialTabsState = (): Tabs | undefined => {
      if (!tabs) return undefined
      const copy = { ...tabs }
      if (!id) {
         Object.keys(copy).forEach((key) => {
            copy[key] = { ...copy[key], disabled: true }
         })
      }
      return copy
   }

   const watchers = useRef<{
      [key: string]: (value: AnyTypes) => void
   }>({})
   const autoCompleteDependenciesRef = useRef<{
      [key: string]: (data: Record<string, unknown>) => Record<string, unknown>
   }>({})
   const formInstanceRef = useRef<UseFormReturn | null>(null)
   const onBeforeSaveRef = useRef<(data: Record<string, unknown>) => Promise<boolean>>()
   const onAfterSaveRef = useRef<() => Promise<boolean>>()
   const onCreateInitRef = useRef<() => void>()
   const onEditInitRef = useRef<() => void>()

   const [isSending, setIsSending] = useState<boolean>(false)
   const [tabsState, setTabState] = useState<Tabs | undefined>(getInitialTabsState)

   const formFields = useMemo(() => {
      const clonedFields = structuredClone(model.fields)
      Object.keys(clonedFields).forEach((key: keyof Fields) => {
         const field = clonedFields[key]
         field.config.show = field.config.edit
      })
      return clonedFields
   }, [model.fields])

   const defaultValues = useMemo(() => {
      const values: { [key: string]: AnyTypes } = {}
      Object.keys(formFields).forEach((key: keyof Fields) => {
         const field = formFields[key]
         if (field.type === 'boolean') {
            const booleanConfig = field.config as BooleanConfig
            values[key] = booleanConfig.default
         } else {
            values[key] = null
         }
      })
      return values
   }, [formFields])

   const [fields, setFields] = useState<Fields>(formFields)
   const [formDividers, setFormDividers] = useState<Record<string, string>>({})
   const [afterFieldComponents, setAfterFieldComponents] = useState<Record<string, ReactNode>>({})
   const [showButtonSubmit, setShowButtonSubmit] = useState<boolean>(true)
   const [showButtonCancel, setShowButtonCancel] = useState<boolean>(true)
   const [mainTabLabel, setMainTabLabel] = useState<string>('Informações')

   const {
      data,
      isLoading,
      isError: isFetchError,
      error: fetchError,
   } = useFetchById(model.route, id)

   const upsertMutation = useUpsert(model.route, id)

   function getValues<
      K extends keyof T['fields'],
      U extends ReferencesTypes[T['fields'][K]['type']] | null,
   >(): Record<K, U> {
      const formInstance = getFormInstance()
      return (formInstance?.getValues() || {}) as Record<K, U>
   }

   function setValue<
      K extends keyof T['fields'],
      U extends ReferencesTypes[T['fields'][K]['type']] | null,
   >(field: K, value: U) {
      if (field in fields) {
         const formInstance = getFormInstance()
         formInstance?.setValue(field as string, value)
      } else {
         throw new Error(`setValue: Field ${field as string} not found in model`)
      }
   }

   function getValue<
      K extends keyof T['fields'],
      U extends ReferencesTypes[T['fields'][K]['type']] | null,
   >(field: K): U {
      if (field in fields) {
         const formInstance = getFormInstance()
         return formInstance?.getValues(field as string)
      } else {
         throw new Error(`getValue: Field ${field as string} not found in model`)
      }
   }

   function setFormInstance(instance: UseFormReturn) {
      formInstanceRef.current = instance
   }

   function getFormInstance() {
      return formInstanceRef.current
   }

   function onBeforeSave(callback: (data: Record<string, unknown>) => Promise<boolean>) {
      onBeforeSaveRef.current = callback
   }

   function onAfterSave(callback: () => Promise<boolean>) {
      onAfterSaveRef.current = callback
   }

   function onCreateInit(callback: () => void) {
      onCreateInitRef.current = callback
   }

   function onEditInit(callback: () => void) {
      onEditInitRef.current = callback
   }

   function onFieldChange<
      K extends keyof T['fields'],
      U extends ReferencesTypes[T['fields'][K]['type']] | null,
   >(field: K, callback: (value: U) => void): void {
      if (field in fields) {
         watchers.current[field as string] = callback as (value: AnyTypes) => void
      } else {
         throw new Error(`watch: Field ${field as string} not found in model`)
      }
   }

   function setAutoCompleteDependency<
      K extends keyof T['fields'],
      F extends keyof T['fields'],
      U extends ReferencesTypes[T['fields'][K]['type']] | null,
   >(field: K, callback: (data: Record<F, U>) => Record<string, unknown>) {
      autoCompleteDependenciesRef.current[field as string] = (data: Record<string, unknown>) =>
         callback(data as Record<F, U>)
   }

   function setFieldVisibility<K extends keyof T['fields']>(field: K, value: boolean) {
      setFields((prevFields: Fields) => {
         const newFields = { ...prevFields }
         newFields[field].config.show = value
         return newFields
      })
   }

   function setFieldLabel<K extends keyof T['fields']>(field: K, value: string) {
      setFields((prevFields) => {
         const newFields = { ...prevFields }
         newFields[field].label = value
         return newFields
      })
   }

   function setFormDivider<K extends keyof T['fields']>(field: K, label: string) {
      if (!(field in fields)) {
         throw new Error(`setFormDivider: Field ${field as string} not found in model`)
      }

      setFormDividers((prev) => ({ ...prev, [field as string]: label }))
   }

   function setAfterFieldComponent<K extends keyof T['fields']>(field: K, component: ReactNode) {
      if (!(field in fields)) {
         throw new Error(`setAfterFieldComponent: Field ${field as string} not found in model`)
      }

      setAfterFieldComponents((prev) => ({ ...prev, [field as string]: component }))
   }

   function setFieldConfig<K extends keyof T['fields'], C extends FieldConfig = FieldConfig>(
      field: K,
      config: Partial<C>
   ) {
      if (fields && !(field in fields)) {
         throw new Error(`setFieldConfig: Field ${field as string} not found in model`)
      }

      setFields((prevFields) => {
         const newFields = { ...prevFields }
         newFields[field].config = { ...newFields[field].config, ...config }
         return newFields
      })
   }

   function disableForm() {
      Object.keys(model.fields).forEach((key) => {
         if (model.fields[key].config.edit) {
            setFieldConfig(key as keyof T['fields'], { disabled: true })
         }
      })
      setShowButtonSubmit(false)
   }

   function getFieldOptions<K extends keyof T['fields']>(field: K): SelectConfig['itens'] | null {
      const config = fields[field].config as SelectConfig

      if (fields[field].type === 'select') {
         return config.itens
      } else {
         return null
      }
   }

   function getFieldOption<K extends keyof T['fields']>(
      field: K,
      value: string
   ): { value: string; label: string } | null {
      const config = fields[field].config as SelectConfig

      if (fields[field].type === 'select') {
         const findOption = (items: { value: string; label: string }[]) => {
            return items.find((item) => item.value === value) || null
         }

         if ('groups' in config && config.groups) {
            for (const group of config.groups) {
               const option = findOption(group.items)
               if (option) return option
            }
            return null
         }

         if ('itens' in config && config.itens) {
            return findOption(config.itens)
         }

         return null
      } else {
         return null
      }
   }

   function setTabConfig<K extends keyof Tabs>(
      tab: K,
      config: Partial<{ disabled: boolean; hidden: boolean }>
   ) {
      if (tabsState && !(tab in tabsState)) {
         throw new Error(`setTabConfig: Tab ${tab as string} not found in tabs`)
      }

      setTabState((prevTabs) => {
         if (!prevTabs) return prevTabs

         const newTabs = { ...prevTabs }
         newTabs[tab] = { ...newTabs[tab], ...config }
         return newTabs
      })
   }

   // eslint-disable-next-line @typescript-eslint/no-explicit-any
   async function parseData(data: Record<string, any>) {
      const formInstance = getFormInstance()

      formInstance?.setValue('id', data.id)
      formInstance?.setValue('createdAt', new Date(data.createdAt))
      formInstance?.setValue('updatedAt', new Date(data.updatedAt))

      Object.keys(formFields).forEach((key: keyof Fields) => {
         let value = data[key] === undefined ? null : data[key]

         if (value && formFields[key].type == 'date') {
            const [year, month, day] = value.split('T')[0].split('-')
            value = new Date(year, month - 1, day)
         } else if (formFields[key].type == 'password') {
            value = ''
         }

         formInstance?.setValue(key as string, value)
      })
   }

   async function onSubmit(data: z.infer<z.ZodObject<z.ZodRawShape>>) {
      setIsSending(true)

      if (onBeforeSaveRef.current) {
         const beforeSaveRefResponse = await onBeforeSaveRef.current(data)
         if (!beforeSaveRefResponse) {
            setIsSending(false)
            return
         }
      }

      try {
         const formInstance = getFormInstance()

         formInstance?.setValue('id', undefined)
         formInstance?.setValue('createdAt', undefined)
         formInstance?.setValue('updatedAt', undefined)

         const response = await upsertMutation.mutateAsync(data)

         formInstance?.setValue('id', response.id)
         formInstance?.setValue('createdAt', new Date(response.createdAt))
         formInstance?.setValue('updatedAt', new Date(response.updatedAt))

         if (onAfterSaveRef.current) {
            const afterSaveRefResponse = await onAfterSaveRef.current()
            if (!afterSaveRefResponse) {
               setIsSending(false)
               return
            }
         }

         toast({
            description: id ? 'Alterações salvas com sucesso!' : 'Cadastro realizado com sucesso!',
            variant: 'success',
            duration: 1500,
         })

         setIsSending(false)

         if (onComplete) {
            onComplete({
               id: response.id,
               shoudKeepOnEdit: Boolean(
                  !id && tabsState && Object.values(tabsState).some((tab) => !tab.hidden)
               ),
            })
         }
      } catch (error) {
         setIsSending(false)
         handleApiError(error)
      }
   }

   function submit() {
      const formInstance = getFormInstance()
      formInstance?.handleSubmit(onSubmit)()
   }

   useEffect(() => {
      if (isFetchError) {
         handleApiError(fetchError)
      }
   }, [isFetchError, fetchError])

   useEffect(() => {
      if (id && tabsState && tabs) {
         setTabState((prev) => {
            if (!prev) return prev
            const next = { ...prev }
            Object.keys(next).forEach((key) => {
               next[key] = { ...next[key], disabled: false }
            })
            return next
         })
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps -- re-enable tabs only when id becomes defined (e.g. after "keep on edit")
   }, [id])

   useEffect(() => {
      if (!data) return

      parseData(data)

      onEditInitRef.current?.()

      const canEdit = hasPermission(model.route, 'edit')

      if (!canEdit) {
         setTimeout(() => {
            disableForm()
         }, 50)
      }
   }, [data])

   useEffect(() => {
      if (id) return
      onCreateInitRef.current?.()
   }, [])

   useEffect(() => {
      const formInstance = getFormInstance()

      if (!formInstance || Object.keys(watchers.current).length == 0) return

      const subscription = formInstance.watch((data, { name }) => {
         if (name && watchers.current[name]) {
            watchers.current[name](data[name])
         }
      })

      return () => subscription.unsubscribe()
   }, [])

   useEffect(() => {
      setFields((prevFields) => {
         const newFields = { ...formFields }
         Object.keys(prevFields).forEach((key) => {
            if (prevFields[key].config.show !== formFields[key].config.show) {
               newFields[key].config.show = prevFields[key].config.show
            }
         })
         return newFields
      })
   }, [formFields])

   const contextValue: CrudEditContextType<T> = {
      id,
      getFormType: () => (id ? 'edit' : 'create'),
      getValues,
      setValue,
      getValue,
      onBeforeSave: onBeforeSave as <
         K extends keyof T['fields'],
         U extends ReferencesTypes[T['fields'][K]['type']] | null | undefined,
      >(
         callback: (data: Record<K, U>) => Promise<boolean>
      ) => void,
      onAfterSave,
      onCreateInit,
      onEditInit,
      onFieldChange,
      setFieldVisibility,
      setFieldLabel,
      setFieldConfig,
      setAutoCompleteDependency,
      getFieldOptions,
      getFieldOption,
      setTabConfig,
      setShowButtonSubmit,
      setShowButtonCancel,
      setMainTabLabel,
      setFormDivider,
      setAfterFieldComponent,
      disableForm,
      submit,
      isSending,
   }

   const hasMultilanguageField = useMemo(
      () =>
         Object.values(fields).some(
            (field) =>
               ('inputType' in field.config && field.config.inputType === 'multilanguage') ||
               ('multilanguage' in field.config && field.config.multilanguage)
         ),
      [fields]
   )

   const crudForm = (
      <CrudForm
         fields={fields}
         defaultValues={defaultValues}
         onSubmit={onSubmit}
         onCancel={showButtonCancel ? onCancel : undefined}
         isSending={isSending}
         isDisabled={isLoading || isFetchError}
         formRef={setFormInstance}
         route={model.route}
         autoCompleteDependencies={autoCompleteDependenciesRef.current}
         showLanguageSelector={hasMultilanguageField}
         showButtonSubmit={showButtonSubmit}
         formDividers={formDividers}
         afterFieldComponents={afterFieldComponents}
      >
         {children}
      </CrudForm>
   )

   return (
      <CrudEditContext.Provider value={contextValue}>
         {tabs === undefined ? (
            <>{crudForm}</>
         ) : (
            <CrudTabs
               tabs={{
                  mainTab: {
                     label: mainTabLabel,
                     component: crudForm,
                  },
                  ...tabsState,
               }}
            ></CrudTabs>
         )}
         {/* {children} */}
      </CrudEditContext.Provider>
   )
}

const useCrudEdit = <T extends ModelConfig>(model: T) => {
   const context = useContext(CrudEditContext) as CrudEditContextType<typeof model>
   if (!context) {
      throw new Error('useCrudEdit must be used within a CrudEditProvider')
   }
   return context
}

export { CrudEdit, useCrudEdit }
export type { Tabs, OnCompleteParams }
