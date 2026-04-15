import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { useForm } from 'react-hook-form'
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { DataTableContext, useDataTable } from './data-table'
import { useContext, useEffect, useMemo } from 'react'
import { debounce } from 'lodash'

const formSchema = z.object({
   search: z.string(),
})

const DataTableToolbarSearch = () => {
   const context = useContext(DataTableContext)

   if (context === null)
      throw new Error(
         '`DataTableToolbarSearch` must be used within `DataTable`'
      )

   const { search, setSearch, fields } = useDataTable()

   const searchPlaceholder = Object.keys(fields)
      .filter(
         (key) =>
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            'search' in fields[key].config && (fields[key].config as any).search
      )
      .map((key) => fields[key].label.toLocaleLowerCase())
      .join(', ')

   const form = useForm<z.infer<typeof formSchema>>({
      resolver: zodResolver(formSchema),
      defaultValues: {
         search: search,
      },
   })

   const searchValue = form.watch('search')

   const debouncedSetSearch = useMemo(
      () =>
         debounce((value: string) => {
            setSearch(value)
         }, 500),
      [setSearch]
   )

   useEffect(() => {
      debouncedSetSearch(searchValue || '')
   }, [searchValue, debouncedSetSearch])

   useEffect(() => {
      return () => {
         debouncedSetSearch.cancel()
      }
   }, [debouncedSetSearch])

   const handleClear = () => {
      form.setValue('search', '')
      setSearch('')
   }

   return (
      <Form {...form}>
         <form className="w-full" onSubmit={(e) => e.preventDefault()}>
            <div className="relative max-w-[400px]">
               <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
               <FormField
                  control={form.control}
                  name="search"
                  render={({ field }) => (
                     <FormItem>
                        <FormControl>
                           <Input
                              {...field}
                              autoComplete="off"
                              type="text"
                              placeholder={
                                 searchPlaceholder
                                    ? `Pesquise por ${searchPlaceholder}...`
                                    : 'Pesquisar...'
                              }
                              className={`w-full rounded-lg bg-background pl-8 ${
                                 searchValue ? 'pr-8' : ''
                              }`}
                           />
                        </FormControl>
                     </FormItem>
                  )}
               />
               {searchValue && (
                  <button
                     type="button"
                     onClick={handleClear}
                     className="absolute right-2.5 top-2.5 h-4 w-4 text-muted-foreground transition-colors hover:text-foreground"
                  >
                     <X className="h-4 w-4" />
                  </button>
               )}
            </div>
         </form>
      </Form>
   )
}

export default DataTableToolbarSearch
