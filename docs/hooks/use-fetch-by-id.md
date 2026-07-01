# useFetchById

Wrapper de `react-query` para buscar um registro por `id`.

## Assinatura

```ts
useFetchById<T>(route, id)
```

## Retorno

O retorno é o `useQuery` do `react-query`.

## Como usar

```tsx
const { data } = useFetchById<Client>('/clients', id)
```

## Detalhes

`route`
: Rota base da entidade.

`id`
: ID do registro. A query só executa quando o `id` está definido.
