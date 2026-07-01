# CRUD Básico

Exemplo de CRUD padrão com listagem e edição.

## Estrutura

- `ModelConfig`
- `CrudListPage`
- `CrudEditPage`
- controlador de listagem
- controlador de edição

## Exemplo

```tsx
export function ClientList() {
  return (
    <CrudListPage model={ClientModel}>
      <ClientListController />
    </CrudListPage>
  )
}

export function ClientEdit() {
  return (
    <CrudEditPage model={ClientModel}>
      <ClientEditController />
    </CrudEditPage>
  )
}
```

## O que acontece automaticamente

- permissão de `view`, `create`, `edit` e `delete`
- navegação para create e edit
- carregamento do registro quando existir `id`
- submit com create ou patch conforme o modo
# CRUD Básico

Exemplo de CRUD padrão com listagem e edição.

## Estrutura

- `ModelConfig`
- `CrudListPage`
- `CrudEditPage`
- um controlador de listagem
- um controlador de edição

## Exemplo

```tsx
export function ClientList() {
  return (
    <CrudListPage model={ClientModel}>
      <ClientListController />
    </CrudListPage>
  )
}

export function ClientEdit() {
  return (
    <CrudEditPage model={ClientModel}>
      <ClientEditController />
    </CrudEditPage>
  )
}
```

## O que acontece automaticamente

- permissão de view/create/edit/delete
- navegação para create e edit
- carregamento do registro quando existir `id`
- submit com create ou patch conforme o modo
