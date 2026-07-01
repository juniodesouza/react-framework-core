# Guia Rápido

Este guia mostra o mínimo para colocar um CRUD no ar.

## 1. Defina o model

```ts
export const ClientModel = defineModel<ClientModelType>({
  label: 'Clientes',
  route: 'clients',
  settings: {
    create: true,
    edit: true,
    delete: true,
  },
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
  },
})
```

## 2. Renderize a listagem

```tsx
export function ClientList() {
  return (
    <CrudListPage model={ClientModel}>
      <ClientListController />
    </CrudListPage>
  )
}
```

## 3. Renderize a edição

```tsx
export function ClientEdit() {
  return (
    <CrudEditPage model={ClientModel}>
      <ClientEditController />
    </CrudEditPage>
  )
}
```

## 4. Personalize com hooks

Use `useCrudList`, `useCrudEdit` e `useCrudLayout` para ajustar título, ações, regras e comportamento de campos.
