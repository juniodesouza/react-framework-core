# Campo Select

O campo `select` permite seleção de uma opção de uma lista predefinida, com suporte a grupos organizados.

## Configuração Básica

```ts
status: {
   label: 'Status',
   type: 'select',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 4,
      placeholder: 'Selecione o status',
      itens: [
         { value: 'active', label: 'Ativo' },
         { value: 'inactive', label: 'Inativo' }
      ]
   }
}
```

## Propriedades Disponíveis

### Propriedades Básicas

- **`require`** (obrigatório): Define se o campo é obrigatório
- **`placeholder`**: Texto exibido quando nenhuma opção está selecionada

### Formato de Opções

O campo select suporta dois formatos de organização das opções:

#### 1. Lista Simples (`itens`)

```ts
category: {
   label: 'Categoria',
   type: 'select',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      itens: [
         { value: 'electronics', label: 'Eletrônicos' },
         { value: 'clothing', label: 'Roupas' },
         { value: 'books', label: 'Livros' },
         { value: 'home', label: 'Casa e Jardim' }
      ]
   }
}
```

#### 2. Grupos Organizados (`groups`)

```ts
priority: {
   label: 'Prioridade',
   type: 'select',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 4,
      groups: [
         {
            label: 'Alta Prioridade',
            items: [
               { value: 'urgent', label: 'Urgente' },
               { value: 'high', label: 'Alta' }
            ]
         },
         {
            label: 'Prioridade Normal',
            items: [
               { value: 'medium', label: 'Média' },
               { value: 'low', label: 'Baixa' }
            ]
         }
      ]
   }
}
```

## Exemplos Práticos

### Status Simples

```ts
status: {
   label: 'Status',
   type: 'select',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 4,
      itens: [
         { value: 'pending', label: 'Pendente' },
         { value: 'approved', label: 'Aprovado' },
         { value: 'rejected', label: 'Rejeitado' },
         { value: 'canceled', label: 'Cancelado' }
      ]
   }
}
```

### Categorias com Grupos

```ts
productCategory: {
   label: 'Categoria do Produto',
   type: 'select',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      groups: [
         {
            label: 'Eletrônicos',
            items: [
               { value: 'smartphone', label: 'Smartphone' },
               { value: 'laptop', label: 'Notebook' },
               { value: 'tablet', label: 'Tablet' }
            ]
         },
         {
            label: 'Roupas',
            items: [
               { value: 'shirt', label: 'Camiseta' },
               { value: 'pants', label: 'Calça' },
               { value: 'shoes', label: 'Sapatos' }
            ]
         },
         {
            label: 'Casa e Jardim',
            items: [
               { value: 'furniture', label: 'Móveis' },
               { value: 'decoration', label: 'Decoração' },
               { value: 'garden', label: 'Jardim' }
            ]
         }
      ]
   }
}
```

### Estados Brasileiros

```ts
state: {
   label: 'Estado',
   type: 'select',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 4,
      groups: [
         {
            label: 'Região Norte',
            items: [
               { value: 'AC', label: 'Acre' },
               { value: 'AM', label: 'Amazonas' },
               { value: 'AP', label: 'Amapá' },
               { value: 'PA', label: 'Pará' },
               { value: 'RO', label: 'Rondônia' },
               { value: 'RR', label: 'Roraima' },
               { value: 'TO', label: 'Tocantins' }
            ]
         },
         {
            label: 'Região Nordeste',
            items: [
               { value: 'AL', label: 'Alagoas' },
               { value: 'BA', label: 'Bahia' },
               { value: 'CE', label: 'Ceará' },
               { value: 'MA', label: 'Maranhão' },
               { value: 'PB', label: 'Paraíba' },
               { value: 'PE', label: 'Pernambuco' },
               { value: 'PI', label: 'Piauí' },
               { value: 'RN', label: 'Rio Grande do Norte' },
               { value: 'SE', label: 'Sergipe' }
            ]
         },
         {
            label: 'Região Centro-Oeste',
            items: [
               { value: 'DF', label: 'Distrito Federal' },
               { value: 'GO', label: 'Goiás' },
               { value: 'MT', label: 'Mato Grosso' },
               { value: 'MS', label: 'Mato Grosso do Sul' }
            ]
         },
         {
            label: 'Região Sudeste',
            items: [
               { value: 'ES', label: 'Espírito Santo' },
               { value: 'MG', label: 'Minas Gerais' },
               { value: 'RJ', label: 'Rio de Janeiro' },
               { value: 'SP', label: 'São Paulo' }
            ]
         },
         {
            label: 'Região Sul',
            items: [
               { value: 'PR', label: 'Paraná' },
               { value: 'RS', label: 'Rio Grande do Sul' },
               { value: 'SC', label: 'Santa Catarina' }
            ]
         }
      ]
   }
}
```

### Tipos de Usuário

```ts
userType: {
   label: 'Tipo de Usuário',
   type: 'select',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 4,
      itens: [
         { value: 'admin', label: 'Administrador' },
         { value: 'manager', label: 'Gerente' },
         { value: 'employee', label: 'Funcionário' },
         { value: 'client', label: 'Cliente' }
      ]
   }
}
```

### Níveis de Acesso

```ts
accessLevel: {
   label: 'Nível de Acesso',
   type: 'select',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 4,
      groups: [
         {
            label: 'Administrativo',
            items: [
               { value: 'super_admin', label: 'Super Administrador' },
               { value: 'admin', label: 'Administrador' }
            ]
         },
         {
            label: 'Operacional',
            items: [
               { value: 'manager', label: 'Gerente' },
               { value: 'supervisor', label: 'Supervisor' },
               { value: 'operator', label: 'Operador' }
            ]
         },
         {
            label: 'Consulta',
            items: [
               { value: 'viewer', label: 'Visualizador' },
               { value: 'guest', label: 'Convidado' }
            ]
         }
      ]
   }
}
```

## Comportamentos Especiais

### Busca no Select

O campo select inclui funcionalidade de busca quando há muitas opções. O usuário pode digitar para filtrar as opções disponíveis.

### Agrupamento Visual

Quando usando `groups`, as opções são organizadas visualmente com separadores e cabeçalhos de grupo.

### Validação

- O campo é obrigatório quando `require: true`
- Apenas valores válidos da lista podem ser selecionados
- O placeholder é exibido quando nenhuma opção está selecionada

## Dicas de Uso

### Organização de Opções

- Use **grupos** quando há muitas opções ou quando faz sentido agrupá-las logicamente
- Use **lista simples** para poucas opções ou quando não há necessidade de agrupamento
- Ordene as opções por frequência de uso (mais usadas primeiro)

### Nomenclatura

- Use `value` em inglês para facilitar integração com APIs
- Use `label` em português para melhor experiência do usuário
- Mantenha consistência na nomenclatura dos valores

### Performance

- Para listas muito grandes (100+ itens), considere usar `autocomplete` em vez de `select`
- Grupos ajudam na navegação quando há muitas opções

## Integração com APIs

O valor selecionado é sempre o `value` da opção escolhida. Para exibir o label correspondente, use formatadores de campo:

```tsx
// No componente de listagem
setFieldFormatter('status', (value) => {
   const statusMap = {
      pending: 'Pendente',
      approved: 'Aprovado',
      rejected: 'Rejeitado',
      canceled: 'Cancelado',
   }
   return statusMap[value as keyof typeof statusMap] || value
})
```
