# CrudProvider

`CrudProvider` injeta a instância de API que os hooks e componentes do framework usam para falar com o backend.

## Assinatura

```ts
<CrudProvider api={axiosInstance}>
  {children}
</CrudProvider>
```

## Responsabilidade

- expor `api` via contexto
- permitir que `useFetch`, `useFetchById`, `useUpsert` e `useDelete` usem a mesma instância

## Observação

Sem o provider, o framework não tem contexto suficiente para executar chamadas HTTP.
