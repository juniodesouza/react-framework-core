# useFetch

Wrapper de `react-query` para `GET` com a instância de API do projeto.

## Assinatura

```ts
useFetch<T>(route, params, enabled?)
```

## Retorno

O retorno é o `useQuery` do `react-query`.

## Como usar

```tsx
const { data, isLoading } = useFetch<MyResponse>('/clients', {
  params: { search: 'joao' },
})
```

## Detalhes

`route`
: Caminho relativo da API.

`params`
: Objeto repassado como configuração do `axios.get`.

`enabled?`
: Liga ou desliga a execução da query.
