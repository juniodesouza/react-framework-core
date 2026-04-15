# Framework de CRUD

Este diretório contém uma pequena camada de abstração para construção de telas de cadastro e listagem (CRUD) de forma genérica.

## 📚 Documentação Completa

A documentação completa está organizada na pasta [`docs/`](./docs/README.md). Lá você encontrará:

- **[Guia de Início Rápido](./docs/guides/quick-start.md)** - Primeiros passos
- **[Componentes](./docs/components/)** - Documentação de cada componente
- **[Tipos de Campo](./docs/field-types/)** - Documentação de cada tipo de campo
- **[Hooks e Contextos](./docs/hooks/)** - Documentação dos hooks disponíveis
- **[Guias e Exemplos](./docs/guides/)** - Exemplos práticos e casos de uso

## 🚀 Início Rápido

### 1. Definindo um Modelo

```ts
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

### 2. Criando as Páginas

```tsx
// Listagem
import { CrudListPage } from '@/lib/fw'
import { ClientModel } from '../../models/client.model'

export function ClientList() {
   return (
      <CrudListPage model={ClientModel}>
         {/* Componentes adicionais se necessário */}
      </CrudListPage>
   )
}

// Edição
import { CrudEditPage } from '@/lib/fw'

export function ClientEdit() {
   return (
      <CrudEditPage model={ClientModel}>
         {/* Componentes adicionais se necessário */}
      </CrudEditPage>
   )
}
```

## ✨ Principais Funcionalidades

- ✅ **Formulários automáticos** baseados em modelos
- ✅ **Listagens com paginação** e busca
- ✅ **Validação integrada** com Zod
- ✅ **Sistema de permissões** automático
- ✅ **Ações personalizadas** na toolbar e linhas
- ✅ **Formatadores de campo** customizáveis
- ✅ **Suporte a abas** para formulários complexos
- ✅ **Upload de arquivos** com preview e recorte
- ✅ **13 tipos de campo** diferentes

## 🎯 Tipos de Campo Disponíveis

| Tipo             | Descrição            | Exemplo de Uso                 |
| ---------------- | -------------------- | ------------------------------ |
| **string**       | Texto simples        | Nome, e-mail, telefone         |
| **number**       | Números inteiros     | Idade, quantidade, código      |
| **password**     | Senhas com validação | Senhas de usuário              |
| **select**       | Lista de opções      | Status, categoria, tipo        |
| **autocomplete** | Busca com sugestões  | Cliente, produto, cidade       |
| **boolean**      | Verdadeiro/falso     | Ativo, verificado, público     |
| **date**         | Datas                | Data de nascimento, vencimento |
| **time**         | Horários             | Hora de início, duração        |
| **float**        | Números decimais     | Preço, peso, altura            |
| **currency**     | Valores monetários   | Preço, salário, valor          |
| **textarea**     | Texto longo          | Descrição, observações         |
| **texteditor**   | Editor rico          | Conteúdo, artigo               |
| **file**         | Upload de arquivos   | Imagem, documento, anexo       |

## 🔧 Componentes Principais

### CrudListPage

Página completa de listagem com funcionalidades avançadas:

- Paginação automática
- Busca em tempo real
- Ações personalizadas
- Formatadores de campo

### CrudEditPage

Página de edição com formulário automático:

- Validação integrada
- Campos responsivos
- Suporte a abas
- Hooks personalizáveis

### DataTable

Componente base para tabelas:

- Ordenação por colunas
- Filtros avançados
- Loading states
- Ações customizáveis

## 📖 Exemplos Práticos

### CRUD com Ações Personalizadas

```tsx
import { CrudListPage, useCrudList } from '@/lib/fw'
import { ClientModel } from '../../models/client.model'
import { Check, X, Download } from 'lucide-react'
import { useEffect } from 'react'

function ClientListComponent() {
   const { setTableAction, setTableRowAction, setFieldFormatter } =
      useCrudList(ClientModel)

   useEffect(() => {
      // Ação na toolbar
      setTableAction('export', {
         icon: <Download />,
         label: 'Exportar clientes',
         onClick: () => {
            // Lógica para exportar
         },
      })

      // Ações nas linhas
      setTableRowAction('approve', {
         icon: <Check className="text-green-600" />,
         label: 'Aprovar cliente',
         onClick: (id: string) => {
            // Lógica para aprovar
         },
      })

      // Formatador personalizado
      setFieldFormatter('status', (value) => {
         const status = value as string
         return (
            <span
               className={`rounded px-2 py-1 text-xs ${
                  status === 'active'
                     ? 'bg-green-100 text-green-800'
                     : 'bg-red-100 text-red-800'
               }`}
            >
               {status === 'active' ? 'Ativo' : 'Inativo'}
            </span>
         )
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

### CRUD com Abas

```tsx
import { CrudEditPage, Tabs } from '@/lib/fw'
import { EventModel } from '../models/event.model'
import { EventTicketList } from '../tabs/tickets/event-ticket.list'
import { OrderList } from '../tabs/orders/order.list'

export function EventEdit() {
   const tabs: Tabs = {
      tickets: {
         label: 'Ingressos',
         component: <EventTicketList />,
      },
      orders: {
         label: 'Pedidos',
         component: <OrderList />,
      },
   }

   return (
      <CrudEditPage model={EventModel} tabs={tabs}>
         {/* Formulário principal */}
      </CrudEditPage>
   )
}
```

## 🔗 Links Úteis

- **[Documentação Completa](./docs/README.md)** - Índice completo da documentação
- **[Guia de Início Rápido](./docs/guides/quick-start.md)** - Primeiros passos
- **[Tipos de Campo](./docs/field-types/)** - Documentação de cada tipo
- **[Componentes](./docs/components/)** - Documentação dos componentes
- **[Exemplos](./docs/guides/)** - Exemplos práticos

## 🎨 Personalização

O framework é altamente personalizável:

- **Ações customizadas** na toolbar e linhas
- **Formatadores de campo** para exibição personalizada
- **Hooks** para controle avançado
- **Validações** personalizadas
- **Permissões** granulares
- **Temas** e estilos customizáveis

## 🚀 Próximos Passos

1. **[Leia o Guia de Início Rápido](./docs/guides/quick-start.md)**
2. **[Explore os Tipos de Campo](./docs/field-types/)**
3. **[Veja os Exemplos Práticos](./docs/guides/)**
4. **[Consulte a Documentação dos Componentes](./docs/components/)**

---

**Precisa de ajuda?** Consulte a [documentação completa](./docs/README.md) ou explore os [exemplos práticos](./docs/guides/).
