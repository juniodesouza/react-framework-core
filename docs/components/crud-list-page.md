# CrudListPage

O `CrudListPage` é o componente principal para criar páginas de listagem com funcionalidades completas de CRUD.

## Uso Básico

```tsx
import { CrudListPage } from '@/lib/fw'
import { ClientModel } from '../../models/client.model'

export function ClientList() {
   return (
      <CrudListPage model={ClientModel}>
         {/* Componentes adicionais se necessário */}
      </CrudListPage>
   )
}
```

## Funcionalidades Incluídas

### ✅ Funcionalidades Automáticas

- **Listagem paginada** com busca e ordenação
- **Botões de ação** (criar, editar, excluir) baseados nas permissões
- **Integração com API** automática
- **Loading states** e tratamento de erros
- **Responsividade** para diferentes tamanhos de tela
- **Controle de permissões** automático

### 🎯 Funcionalidades Personalizáveis

- **Ações na toolbar** (exportar, importar, etc.)
- **Ações nas linhas** (aprovar, rejeitar, etc.)
- **Formatadores de campo** customizados
- **Filtros personalizados**
- **Callbacks de eventos**

## Personalizando a Listagem

### Adicionando Ações na Toolbar

```tsx
import { CrudListPage, useCrudList } from '@/lib/fw'
import { ClientModel } from '../../models/client.model'
import { Download, Upload, Plus } from 'lucide-react'
import { useEffect } from 'react'

function ClientListComponent() {
   const { setTableAction } = useCrudList(ClientModel)

   useEffect(() => {
      // Ação para exportar dados
      setTableAction('export', {
         icon: <Download />,
         label: 'Exportar clientes',
         onClick: () => {
            // Lógica para exportar
            console.log('Exportando clientes...')
         },
      })

      // Ação para importar dados
      setTableAction('import', {
         icon: <Upload />,
         label: 'Importar clientes',
         onClick: () => {
            // Lógica para importar
            console.log('Importando clientes...')
         },
      })

      // Ação para criar em lote
      setTableAction('bulk-create', {
         icon: <Plus />,
         label: 'Criar em lote',
         onClick: () => {
            // Lógica para criação em lote
            console.log('Criando em lote...')
         },
      })
   }, [])

   return null
}

export function ClientList() {
   return (
      <CrudListPage model={ClientModel}>
         <ClientListComponent />
      </CrudListPage>
   )
}
```

### Adicionando Ações nas Linhas

```tsx
import { CrudListPage, useCrudList } from '@/lib/fw'
import { ClientModel } from '../../models/client.model'
import { Check, X, RotateCcw, Eye } from 'lucide-react'
import { useEffect } from 'react'

function ClientListComponent() {
   const { setTableRowAction } = useCrudList(ClientModel)

   useEffect(() => {
      // Ação para aprovar cliente
      setTableRowAction('approve', {
         icon: <Check className="text-green-600" />,
         label: 'Aprovar cliente',
         onClick: (id: string) => {
            // Lógica para aprovar
            console.log('Aprovando cliente:', id)
         },
      })

      // Ação para rejeitar cliente
      setTableRowAction('reject', {
         icon: <X className="text-red-600" />,
         label: 'Rejeitar cliente',
         onClick: (id: string) => {
            // Lógica para rejeitar
            console.log('Rejeitando cliente:', id)
         },
      })

      // Ação para resetar senha
      setTableRowAction('reset-password', {
         icon: <RotateCcw />,
         label: 'Redefinir senha',
         onClick: (id: string) => {
            // Lógica para resetar senha
            console.log('Resetando senha do cliente:', id)
         },
      })

      // Ação para visualizar detalhes
      setTableRowAction('view', {
         icon: <Eye />,
         label: 'Ver detalhes',
         onClick: (id: string) => {
            // Navegar para página de detalhes
            navigate(`/clients/${id}/details`)
         },
      })
   }, [])

   return null
}

export function ClientList() {
   return (
      <CrudListPage model={ClientModel}>
         <ClientListComponent />
      </CrudListPage>
   )
}
```

### Formatadores de Campo Personalizados

```tsx
import { CrudListPage, useCrudList } from '@/lib/fw'
import { ClientModel } from '../../models/client.model'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useEffect } from 'react'

function ClientListComponent() {
   const { setFieldFormatter } = useCrudList(ClientModel)

   useEffect(() => {
      // Formatador para status com cores
      setFieldFormatter('status', (value) => {
         const status = value as string
         const variant = status === 'active' ? 'default' : 'secondary'
         const label = status === 'active' ? 'Ativo' : 'Inativo'

         return <Badge variant={variant}>{label}</Badge>
      })

      // Formatador para email com link
      setFieldFormatter('email', (value) => {
         const email = value as string
         return (
            <a
               href={`mailto:${email}`}
               className="text-blue-600 hover:underline"
            >
               {email}
            </a>
         )
      })

      // Formatador para nome com link para edição
      setFieldFormatter('name', (value, field, rowData) => {
         const id = (rowData as any).id
         const name = value as string

         return (
            <Button
               variant="link"
               className="h-auto p-0 font-normal"
               onClick={() => navigate(`/clients/${id}/edit`)}
            >
               {name}
            </Button>
         )
      })

      // Formatador para data
      setFieldFormatter('createdAt', (value) => {
         const date = new Date(value as string)
         return date.toLocaleDateString('pt-BR')
      })
   }, [])

   return null
}

export function ClientList() {
   return (
      <CrudListPage model={ClientModel}>
         <ClientListComponent />
      </CrudListPage>
   )
}
```

## Hook useCrudList

O hook `useCrudList` fornece acesso ao contexto da listagem:

```tsx
import { useCrudList } from '@/lib/fw'

function MyComponent() {
   const {
      // Ações da tabela
      setTableAction,
      setTableRowAction,
      setFieldFormatter,

      // Controle da tabela
      refreshTable,
      onRefreshTable,

      // Dados da tabela
      isLoading,
      data,
      search,
      currentPage,
      pageSize,
      totalRecords,
      totalPages,
   } = useCrudList(ClientModel)

   // Use as funções conforme necessário
}
```

### Métodos Disponíveis

#### `setTableAction(name, action)`

Adiciona uma ação na toolbar da tabela.

```tsx
setTableAction('export', {
   icon: <Download />,
   label: 'Exportar',
   onClick: () => {
      // Lógica da ação
   },
   // Opcional: permissão específica
   permission: 'export',
})
```

#### `setTableRowAction(name, action)`

Adiciona uma ação nas linhas da tabela.

```tsx
setTableRowAction('edit', {
   icon: <Edit />,
   label: 'Editar',
   onClick: (id: string) => {
      // Lógica da ação
   },
   // Opcional: permissão específica
   permission: 'edit',
})
```

#### `setFieldFormatter(fieldName, callback)`

Define um formatador personalizado para um campo.

```tsx
setFieldFormatter('status', (value, field, rowData) => {
   // Retorna um componente React
   return <Badge>{value}</Badge>
})
```

#### `refreshTable()`

Força uma nova busca de dados.

```tsx
const handleAction = async () => {
   // Executa alguma ação
   await someAction()

   // Atualiza a tabela
   refreshTable()
}
```

#### `onRefreshTable(callback)`

Registra um callback que é executado sempre que a tabela é atualizada.

```tsx
onRefreshTable((filters) => {
   console.log('Tabela atualizada com filtros:', filters)
})
```

## Exemplo Completo

```tsx
import { CrudListPage, useCrudList } from '@/lib/fw'
import { ClientModel } from '../../models/client.model'
import { Download, Upload, Check, X, Eye, Edit, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useEffect, useState } from 'react'

function ClientListComponent() {
   const {
      setTableAction,
      setTableRowAction,
      setFieldFormatter,
      refreshTable,
   } = useCrudList(ClientModel)

   const [showExportDialog, setShowExportDialog] = useState(false)

   useEffect(() => {
      // Ações na toolbar
      setTableAction('export', {
         icon: <Download />,
         label: 'Exportar clientes',
         onClick: () => setShowExportDialog(true),
      })

      setTableAction('import', {
         icon: <Upload />,
         label: 'Importar clientes',
         onClick: () => {
            // Lógica de importação
         },
      })

      // Ações nas linhas
      setTableRowAction('view', {
         icon: <Eye />,
         label: 'Ver detalhes',
         onClick: (id: string) => {
            navigate(`/clients/${id}`)
         },
      })

      setTableRowAction('edit', {
         icon: <Edit />,
         label: 'Editar',
         onClick: (id: string) => {
            navigate(`/clients/${id}/edit`)
         },
      })

      setTableRowAction('approve', {
         icon: <Check className="text-green-600" />,
         label: 'Aprovar',
         onClick: async (id: string) => {
            await approveClient(id)
            refreshTable()
         },
      })

      setTableRowAction('reject', {
         icon: <X className="text-red-600" />,
         label: 'Rejeitar',
         onClick: async (id: string) => {
            await rejectClient(id)
            refreshTable()
         },
      })

      setTableRowAction('delete', {
         icon: <Trash2 className="text-red-600" />,
         label: 'Excluir',
         onClick: async (id: string) => {
            if (confirm('Tem certeza que deseja excluir?')) {
               await deleteClient(id)
               refreshTable()
            }
         },
      })

      // Formatadores de campo
      setFieldFormatter('status', (value) => {
         const statusMap = {
            pending: { label: 'Pendente', variant: 'secondary' },
            approved: { label: 'Aprovado', variant: 'default' },
            rejected: { label: 'Rejeitado', variant: 'destructive' },
         }

         const config = statusMap[value as keyof typeof statusMap]
         return <Badge variant={config.variant}>{config.label}</Badge>
      })

      setFieldFormatter('email', (value) => {
         return (
            <a
               href={`mailto:${value}`}
               className="text-blue-600 hover:underline"
            >
               {value}
            </a>
         )
      })

      setFieldFormatter('createdAt', (value) => {
         return new Date(value as string).toLocaleDateString('pt-BR')
      })
   }, [])

   return (
      <>
         {/* Dialog de exportação */}
         {showExportDialog && (
            <ExportDialog
               open={showExportDialog}
               onOpenChange={setShowExportDialog}
            />
         )}
      </>
   )
}

export function ClientList() {
   return (
      <CrudListPage model={ClientModel}>
         <ClientListComponent />
      </CrudListPage>
   )
}
```

## Controle de Permissões

As ações respeitam automaticamente as permissões definidas no modelo:

```ts
// No modelo
settings: {
   create: true,  // Botão "Criar" aparece
   edit: true,    // Botão "Editar" aparece
   delete: false  // Botão "Excluir" não aparece
}
```

Para ações personalizadas, você pode definir permissões específicas:

```tsx
setTableAction('admin-export', {
   icon: <Download />,
   label: 'Exportar (Admin)',
   onClick: () => {},
   permission: 'admin', // Só aparece para admins
})
```

## Integração com Rotas

```tsx
// src/features/clients/clients.routes.tsx
import { Route, Routes } from 'react-router-dom'
import { ClientList } from './pages/client.list'
import { ClientEdit } from './pages/client.edit'

export function ClientRoutes() {
   return (
      <Routes>
         <Route path="/" element={<ClientList />} />
         <Route path="/:id" element={<ClientEdit />} />
         <Route path="/new" element={<ClientEdit />} />
      </Routes>
   )
}
```
