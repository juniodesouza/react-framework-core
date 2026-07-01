# useDelete

Mutation para exclusão por `id`.

## Assinatura

```ts
useDelete(route)
```

## Comportamento

- dispara `DELETE /route/:id`
- invalida queries da rota
- remove cache do item excluído

## Como usar

```tsx
const mutation = useDelete('/clients')

const handleDelete = async (id: string) => {
  await mutation.mutateAsync(id)
}
```

## Detalhes

`route`
: Rota base da entidade.
