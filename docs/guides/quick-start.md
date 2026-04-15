# Guia de Início Rápido

Este guia mostra como criar seu primeiro CRUD usando o framework em poucos passos.

## 1. Definindo um Modelo

Primeiro, crie um modelo que descreve seu recurso:

```ts
// src/models/client.model.ts
import { defineModel } from '@/lib/fw'
import type { FieldString, FieldSelect, ModelConfig } from '@/lib/fw'

interface Client extends ModelConfig {
   fields: {
      name: FieldString
      email: FieldString
      status: FieldSelect
   }
}

export const ClientModel = defineModel<Client>({
   label: 'Clientes',
   route: 'clients',
   settings: { create: true, edit: true, delete: true },
   fields: {
      name: {
         label: 'Nome',
         type: 'string',
         config: {
            edit: true,
            list: true,
            require: true,
            size: 6,
         },
      },
      email: {
         label: 'E-mail',
         type: 'string',
         config: {
            edit: true,
            list: true,
            require: true,
            size: 6,
            inputType: 'email',
         },
      },
      status: {
         label: 'Status',
         type: 'select',
         config: {
            edit: true,
            list: true,
            require: true,
            size: 4,
            itens: [
               { value: 'active', label: 'Ativo' },
               { value: 'inactive', label: 'Inativo' },
            ],
         },
      },
   },
})
```

## 2. Criando a Página de Listagem

```tsx
// src/features/clients/pages/client.list.tsx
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

## 3. Criando a Página de Edição

```tsx
// src/features/clients/pages/client.edit.tsx
import { CrudEditPage } from '@/lib/fw'
import { ClientModel } from '../../models/client.model'

export function ClientEdit() {
   return (
      <CrudEditPage model={ClientModel}>
         {/* Componentes adicionais se necessário */}
      </CrudEditPage>
   )
}
```

## 4. Configurando as Rotas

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

## 5. Adicionando ao Menu

```tsx
// src/menus.tsx
export const menus = [
   {
      label: 'Clientes',
      path: '/clients',
      icon: Users,
   },
   // ... outros menus
]
```

## ✅ Pronto!

Agora você tem um CRUD completo funcionando com:

- ✅ Listagem com paginação e busca
- ✅ Formulário de criação e edição
- ✅ Validação automática
- ✅ Botões de ação (criar, editar, excluir)
- ✅ Integração com API

## Próximos Passos

- [Criando um CRUD Completo](./creating-crud.md) - Exemplo mais detalhado
- [Ações Personalizadas](./custom-actions.md) - Adicionando botões customizados
- [CRUD com Abas](./crud-with-tabs.md) - Para formulários complexos
