import {
   Form,
   FormDescription,
   FormField,
   FormItem,
   FormLabel,
   FormMessage,
} from '@/components/ui/form'
import { CrudInput } from './crud-input'
import { Button } from '@/components/ui/button'
import { LoaderCircle } from 'lucide-react'
import { Fields } from '../../types'
import { useForm, UseFormReturn } from 'react-hook-form'
import { z } from 'zod'
import { formValidator } from '../../validators'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useMemo, useState } from 'react'
import {
   CrudFormContext,
   AutoCompleteDependencyCallback,
} from './crud-form.context'
import { useAuth } from '@/contexts/auth.context'
import { Language, LanguageSelector } from '../language-selector'

interface CrudFormProps {
   fields: Fields
   defaultValues: { [key: string]: unknown }
   isSending?: boolean
   isDisabled?: boolean
   onSubmit: (data: z.infer<z.ZodObject<z.ZodRawShape>>) => void
   onCancel?: () => void
   formRef?: (form: UseFormReturn) => void
   route: string
   autoCompleteDependencies?: {
      [key: string]: AutoCompleteDependencyCallback
   }
   showLanguageSelector?: boolean
   showButtonSubmit?: boolean
   validateForm?: boolean
   children?: React.ReactNode
}

const CrudForm = ({
   fields,
   defaultValues,
   isSending,
   isDisabled,
   onSubmit,
   onCancel,
   formRef,
   route,
   autoCompleteDependencies,
   showLanguageSelector = false,
   showButtonSubmit = true,
   validateForm = true,
   children,
}: CrudFormProps) => {
   const formSchema = z.object(formValidator(fields))

   const form = useForm<z.infer<typeof formSchema>>({
      resolver: validateForm ? zodResolver(formSchema) : undefined,
      defaultValues: defaultValues,
   })

   useEffect(() => {
      if (formRef) {
         formRef(form)
      }
   }, [form, formRef])

   const [language, setLanguage] = useState<Language>('pt')

   const contextValue = useMemo(
      () => ({
         getAutoCompleteDependency: (field: string) =>
            autoCompleteDependencies
               ? autoCompleteDependencies[field]
               : undefined,
         getValues: () => form.getValues(),
         language: language,
         setLanguage: setLanguage,
      }),
      [autoCompleteDependencies, form, language]
   )

   const { hasPermission } = useAuth()
   const bollShowButtonSubmit =
      showButtonSubmit &&
      (hasPermission(route, 'create') || hasPermission(route, 'edit'))

   return (
      <Form {...form}>
         <CrudFormContext.Provider value={contextValue}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
               {showLanguageSelector && (
                  <div className="flex justify-end">
                     <LanguageSelector
                        language={language}
                        setLanguage={setLanguage}
                     />
                  </div>
               )}
               <div className="grid grid-cols-12 gap-4">
                  {Object.keys(fields).map(function (key, idx) {
                     return (
                        fields[key].config.show && (
                           <FormField
                              key={idx}
                              control={form.control}
                              name={key}
                              render={({ field }) => (
                                 <FormItem
                                    className={`col-span-12 space-y-0 sm:col-span-${fields[key]?.config.size || '4'}`}
                                    data-testid={`form-field-${key}`}
                                 >
                                    <FormLabel
                                       className="mb-2 flex items-center justify-between"
                                       data-testid={`form-label-${key}`}
                                    >
                                       <span>
                                          {fields[key].label}
                                          <span className="text-xs text-destructive">
                                             {fields[key].config.require
                                                ? '*'
                                                : ''}
                                          </span>
                                       </span>
                                       {(fields[key].type === 'string' ||
                                          fields[key].type === 'textarea') &&
                                          fields[key].config.charCount && (
                                             <span className="text-[0.8rem] text-muted-foreground">
                                                {fields[key].config.maxLength
                                                   ? `${fields[key].config.maxLength - (field.value?.length || 0)} caracteres restantes`
                                                   : `${field.value?.length || 0} caracteres`}
                                             </span>
                                          )}
                                    </FormLabel>
                                    <CrudInput
                                       field={fields[key]}
                                       props={field}
                                       route={route}
                                       name={key}
                                    />
                                    {fields[key].config.description && (
                                       <FormDescription className="pt-1">
                                          {fields[key].config.description}
                                       </FormDescription>
                                    )}
                                    <FormMessage />
                                 </FormItem>
                              )}
                           />
                        )
                     )
                  })}
                  {children}
                  {(onCancel || bollShowButtonSubmit) && (
                     <div className="col-span-12 mt-6 flex items-center justify-center gap-4">
                        {onCancel && (
                           <Button
                              type="button"
                              variant="outline"
                              className="w-40"
                              onClick={onCancel}
                           >
                              Cancelar
                           </Button>
                        )}
                        {bollShowButtonSubmit && (
                           <Button
                              type="submit"
                              className="w-40"
                              disabled={isSending || isDisabled}
                              onClick={() => form.handleSubmit(onSubmit)()}
                           >
                              {isSending && (
                                 <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                              )}
                              Salvar
                           </Button>
                        )}
                     </div>
                  )}
               </div>
            </form>
         </CrudFormContext.Provider>
      </Form>
   )
}

CrudForm.displayName = 'CrudForm'

export { CrudForm }
