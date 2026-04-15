import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { DataTableContext, useDataTable } from './data-table'
import { useContext } from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import {
   ChevronLeft,
   ChevronRight,
   ChevronsLeft,
   ChevronsRight,
} from 'lucide-react'
import {
   Tooltip,
   TooltipContent,
   TooltipProvider,
   TooltipTrigger,
} from '@/components/ui/tooltip'

const DataTablePagination = () => {
   const context = useContext(DataTableContext)

   if (context === null)
      throw new Error('`DataTablePagination` must be used within `DataTable`')

   const {
      isLoading,
      totalRecords,
      pageSize,
      currentPage,
      totalPages,
      setCurrentPage,
      setPageSize,
   } = useDataTable()

   return (
      <div
         data-testid="datatable-pagination"
         className="flex w-full items-center justify-between px-1"
      >
         <div className="flex-1 text-xs text-muted-foreground">
            {isLoading ? (
               <Skeleton className="h-4 w-[95px]" />
            ) : (
               <>
                  {totalRecords} {totalRecords == 1 ? 'Registro' : 'Registros'}
               </>
            )}
         </div>

         <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
               <p className="text-xs text-muted-foreground">
                  Registros por Página:
               </p>
               <Select
                  value={pageSize.toString()}
                  disabled={isLoading}
                  onValueChange={(value) => {
                     setPageSize(Number(value))
                  }}
               >
                  <SelectTrigger className="h-8 w-[42px] border-none px-1 text-muted-foreground shadow-none">
                     <SelectValue placeholder={pageSize.toString()} />
                  </SelectTrigger>
                  <SelectContent side="top">
                     {[15, 30, 45, 60].map((pageSize) => (
                        <SelectItem key={pageSize} value={`${pageSize}`}>
                           {pageSize}
                        </SelectItem>
                     ))}
                  </SelectContent>
               </Select>
            </div>

            <div className="flex items-center">
               <TooltipProvider>
                  <Tooltip>
                     <TooltipTrigger asChild>
                        <Button
                           variant="ghost"
                           className="h-8 w-7 p-0 text-muted-foreground"
                           onClick={() => setCurrentPage(1)}
                           disabled={isLoading || currentPage === 1}
                        >
                           <span className="sr-only">Primeira página</span>
                           <ChevronsLeft />
                        </Button>
                     </TooltipTrigger>
                     <TooltipContent>
                        <p>Primeira página</p>
                     </TooltipContent>
                  </Tooltip>
               </TooltipProvider>

               <TooltipProvider>
                  <Tooltip>
                     <TooltipTrigger asChild>
                        <Button
                           variant="ghost"
                           className="h-8 w-7 p-0 text-muted-foreground"
                           onClick={() => setCurrentPage(currentPage - 1)}
                           disabled={isLoading || currentPage === 1}
                        >
                           <span className="sr-only">Página anterior</span>
                           <ChevronLeft />
                        </Button>
                     </TooltipTrigger>
                     <TooltipContent>
                        <p>Página anterior</p>
                     </TooltipContent>
                  </Tooltip>
               </TooltipProvider>

               {isLoading ? (
                  <Skeleton className="h-4 w-[95px]" />
               ) : (
                  <div className="mx-2 text-xs text-muted-foreground">
                     Página {currentPage} de {totalPages}
                  </div>
               )}

               <TooltipProvider>
                  <Tooltip>
                     <TooltipTrigger asChild>
                        <Button
                           variant="ghost"
                           className="h-8 w-7 p-0 text-muted-foreground"
                           onClick={() => setCurrentPage(currentPage + 1)}
                           disabled={isLoading || currentPage === totalPages}
                        >
                           <span className="sr-only">Próxima página</span>
                           <ChevronRight />
                        </Button>
                     </TooltipTrigger>
                     <TooltipContent>
                        <p>Próxima página</p>
                     </TooltipContent>
                  </Tooltip>
               </TooltipProvider>

               <TooltipProvider>
                  <Tooltip>
                     <TooltipTrigger asChild>
                        <Button
                           variant="ghost"
                           className="h-8 w-7 p-0 text-muted-foreground"
                           onClick={() => setCurrentPage(totalPages)}
                           disabled={isLoading || currentPage === totalPages}
                        >
                           <span className="sr-only">Última página</span>
                           <ChevronsRight />
                        </Button>
                     </TooltipTrigger>
                     <TooltipContent>
                        <p>Última página</p>
                     </TooltipContent>
                  </Tooltip>
               </TooltipProvider>
            </div>
         </div>
      </div>
   )
}

export default DataTablePagination
