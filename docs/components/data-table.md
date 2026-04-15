# DataTable

O `DataTable` é o componente base para todas as listagens do framework. Ele oferece funcionalidades avançadas de paginação, busca, ordenação e formatação de dados.

## Uso Básico

```tsx
import { DataTable } from '@/lib/fw'
import { ClientModel } from '../../models/client.model'

export function MyDataTable() {
   return (
      <DataTable
         fields={ClientModel.fields}
         route={ClientModel.route}
         filters={{}}
         tableActions={{}}
         rowActions={{}}
         fieldFormatters={{}}
      />
   )
}
```

## Propriedades

### Propriedades Obrigatórias

- **`fields`**: Campos do modelo definidos com `defineModel`
- **`route`**: Endpoint da API para buscar os dados

### Propriedades Opcionais

- **`filters`**: Filtros iniciais para a busca
- **`tableActions`**: Ações disponíveis na toolbar
- **`rowActions`**: Ações disponíveis nas linhas
- **`fieldFormatters`**: Formatadores personalizados para campos
- **`onRefreshTable`**: Callback executado quando a tabela é atualizada

## Funcionalidades Principais

### ✅ Paginação Automática

- Controle de página atual
- Tamanho da página configurável
- Total de registros e páginas
- Navegação entre páginas

### 🔍 Busca em Tempo Real

- Campo de busca que filtra dados conforme você digita
- Busca em múltiplos campos
- Debounce para otimizar performance

### 📊 Ordenação

- Clique nos cabeçalhos das colunas para ordenar
- Ordenação ascendente/descendente
- Múltiplas colunas de ordenação

### 🎯 Ações Personalizadas

- Botões na toolbar para ações gerais
- Botões nas linhas para ações específicas
- Controle de permissões automático

### 🎨 Formatadores de Campo

- Exibição customizada de dados específicos
- Componentes React personalizados
- Acesso aos dados completos da linha

### ⏳ Estados de Loading

- Indicadores visuais durante carregamento
- Skeleton loading para melhor UX
- Tratamento de estados de erro

## Hook useDataTable

Para acessar o contexto interno do DataTable:

```tsx
import { useDataTable } from '@/lib/fw'

function MyComponent() {
   const {
      // Estados da tabela
      isLoading,
      data,
      search,
      currentPage,
      pageSize,
      totalRecords,
      totalPages,

      // Configurações
      fields,
      tableActions,
      rowActions,
      fieldFormatters,

      // Funções de controle
      refresh,
      setSearch,
      setCurrentPage,
      setPageSize,
      setFilters,
      setSorting,
   } = useDataTable()

   // Use os dados e funções conforme necessário
}
```

### Estados Disponíveis

#### `isLoading: boolean`

Indica se a tabela está carregando dados.

#### `data: any[]`

Array com os dados atuais da tabela.

#### `search: string`

Termo de busca atual.

#### `currentPage: number`

Página atual (baseada em 1).

#### `pageSize: number`

Número de itens por página.

#### `totalRecords: number`

Total de registros disponíveis.

#### `totalPages: number`

Total de páginas disponíveis.

### Funções de Controle

#### `refresh()`

Força uma nova busca de dados.

```tsx
const handleRefresh = () => {
   refresh()
}
```

#### `setSearch(term: string)`

Define o termo de busca.

```tsx
const handleSearch = (term: string) => {
   setSearch(term)
}
```

#### `setCurrentPage(page: number)`

Define a página atual.

```tsx
const handlePageChange = (page: number) => {
   setCurrentPage(page)
}
```

#### `setPageSize(size: number)`

Define o tamanho da página.

```tsx
const handlePageSizeChange = (size: number) => {
   setPageSize(size)
}
```

#### `setFilters(filters: Record<string, any>)`

Define filtros adicionais.

```tsx
const handleFilterChange = (filters: Record<string, any>) => {
   setFilters(filters)
}
```

## Exemplo Completo

```tsx
import { DataTable, useDataTable } from '@/lib/fw'
import { ClientModel } from '../../models/client.model'
import { Download, Upload, Check, X, Eye, Edit } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useEffect, useState } from 'react'

function DataTableComponent() {
   const {
      isLoading,
      data,
      search,
      currentPage,
      pageSize,
      totalRecords,
      refresh,
      setSearch,
      setCurrentPage,
      setPageSize,
   } = useDataTable()

   const [tableActions, setTableActions] = useState({})
   const [rowActions, setRowActions] = useState({})
   const [fieldFormatters, setFieldFormatters] = useState({})

   useEffect(() => {
      // Configurar ações da toolbar
      setTableActions({
         export: {
            icon: <Download />,
            label: 'Exportar',
            onClick: () => {
               console.log('Exportando dados...')
            },
         },
         import: {
            icon: <Upload />,
            label: 'Importar',
            onClick: () => {
               console.log('Importando dados...')
            },
         },
      })

      // Configurar ações das linhas
      setRowActions({
         view: {
            icon: <Eye />,
            label: 'Ver',
            onClick: (id: string) => {
               navigate(`/clients/${id}`)
            },
         },
         edit: {
            icon: <Edit />,
            label: 'Editar',
            onClick: (id: string) => {
               navigate(`/clients/${id}/edit`)
            },
         },
         approve: {
            icon: <Check className="text-green-600" />,
            label: 'Aprovar',
            onClick: async (id: string) => {
               await approveClient(id)
               refresh()
            },
         },
         reject: {
            icon: <X className="text-red-600" />,
            label: 'Rejeitar',
            onClick: async (id: string) => {
               await rejectClient(id)
               refresh()
            },
         },
      })

      // Configurar formatadores de campo
      setFieldFormatters({
         status: (value: any) => {
            const statusMap = {
               pending: { label: 'Pendente', variant: 'secondary' },
               approved: { label: 'Aprovado', variant: 'default' },
               rejected: { label: 'Rejeitado', variant: 'destructive' },
            }

            const config = statusMap[value as keyof typeof statusMap]
            return <Badge variant={config.variant}>{config.label}</Badge>
         },

         email: (value: any) => {
            return (
               <a
                  href={`mailto:${value}`}
                  className="text-blue-600 hover:underline"
               >
                  {value}
               </a>
            )
         },

         createdAt: (value: any) => {
            return new Date(value).toLocaleDateString('pt-BR')
         },
      })
   }, [])

   return (
      <div className="space-y-4">
         {/* Informações da tabela */}
         <div className="flex items-center justify-between">
            <div>
               <p className="text-sm text-gray-600">
                  Mostrando {data.length} de {totalRecords} registros
               </p>
            </div>
            <div className="flex gap-2">
               <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPageSize(10)}
               >
                  10 por página
               </Button>
               <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPageSize(25)}
               >
                  25 por página
               </Button>
               <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPageSize(50)}
               >
                  50 por página
               </Button>
            </div>
         </div>

         {/* DataTable */}
         <DataTable
            fields={ClientModel.fields}
            route={ClientModel.route}
            filters={{}}
            tableActions={tableActions}
            rowActions={rowActions}
            fieldFormatters={fieldFormatters}
            onRefreshTable={(filters) => {
               console.log('Tabela atualizada:', filters)
            }}
         />
      </div>
   )
}

export function MyDataTable() {
   return (
      <DataTableProvider>
         <DataTableComponent />
      </DataTableProvider>
   )
}
```

## Filtros Avançados

```tsx
import { DataTable } from '@/lib/fw'
import { useState } from 'react'

function FilteredDataTable() {
   const [filters, setFilters] = useState({
      status: 'active',
      category: 'premium',
      dateRange: {
         start: '2024-01-01',
         end: '2024-12-31',
      },
   })

   return (
      <DataTable
         fields={ClientModel.fields}
         route={ClientModel.route}
         filters={filters}
         tableActions={{}}
         rowActions={{}}
         fieldFormatters={{}}
         onRefreshTable={(newFilters) => {
            setFilters(newFilters)
         }}
      />
   )
}
```

## Ordenação Personalizada

```tsx
import { DataTable } from '@/lib/fw'

function SortedDataTable() {
   const [sorting, setSorting] = useState({
      field: 'name',
      direction: 'asc',
   })

   return (
      <DataTable
         fields={ClientModel.fields}
         route={ClientModel.route}
         filters={{}}
         tableActions={{}}
         rowActions={{}}
         fieldFormatters={{}}
         onSortChange={(field, direction) => {
            setSorting({ field, direction })
         }}
      />
   )
}
```

## Tratamento de Erros

```tsx
import { DataTable } from '@/lib/fw'
import { toast } from '@/hooks/use-toast'

function DataTableWithErrorHandling() {
   return (
      <DataTable
         fields={ClientModel.fields}
         route={ClientModel.route}
         filters={{}}
         tableActions={{}}
         rowActions={{}}
         fieldFormatters={{}}
         onError={(error) => {
            toast({
               title: 'Erro ao carregar dados',
               description: error.message,
               variant: 'destructive',
            })
         }}
      />
   )
}
```

## Performance e Otimização

### Debounce na Busca

A busca tem debounce automático de 300ms para otimizar as requisições.

### Paginação Eficiente

Os dados são carregados apenas da página atual, não todos os registros.

### Memoização

Os formatadores são memoizados para evitar re-renderizações desnecessárias.

### Lazy Loading

As ações e formatadores são carregados sob demanda.

## Integração com APIs

O DataTable espera que a API retorne dados no formato:

```json
{
   "data": [
      {
         "id": "1",
         "name": "João Silva",
         "email": "joao@email.com",
         "status": "active",
         "createdAt": "2024-01-15T10:30:00Z"
      }
   ],
   "pagination": {
      "currentPage": 1,
      "pageSize": 10,
      "totalRecords": 100,
      "totalPages": 10
   }
}
```

### Parâmetros de Query

O DataTable envia automaticamente os seguintes parâmetros:

- `page`: Página atual
- `limit`: Tamanho da página
- `search`: Termo de busca
- `sort`: Campo de ordenação
- `order`: Direção da ordenação (asc/desc)
- Filtros personalizados
