# API Pública

## Exportado pelo `index.ts`

- `defineModel`
- `CrudListPage`
- `CrudEditPage`
- `CrudListTab`
- `CrudEditTab`
- `CrudLayout`
- `CrudTabs`
- `CrudProvider`
- tipos do domínio do framework

## Usado por deep import no projeto

- `CrudHeader`
- `useFetch`
- `useFetchById`
- `useFetchCep`
- `useDelete`
- `useUpsert`
- `handleApiError`
- `SortableList`

## Regra de documentação

Quando algo é consumido fora da implementação interna e já aparece no app, vale documentar. Quando é apenas infraestrutura do framework, fica fora.
