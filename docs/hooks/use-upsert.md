# useUpsert

Mutation para criar ou atualizar registros.

## Assinatura

```ts
useUpsert(route, id?)
```

## Comportamento

- `POST /route` quando não há `id`
- `PATCH /route/:id` quando há `id`
- invalida queries da rota após sucesso

## Como usar

```tsx
const mutation = useUpsert('/clients', id)

await mutation.mutateAsync({
  name: 'João',
  email: 'joao@email.com',
})
```

## Detalhes

`route`
: Rota base da entidade.

`id?`
: Quando informado, a mutation entra em modo de atualização.
