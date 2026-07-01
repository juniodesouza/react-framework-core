# Imports Públicos vs Deep Imports

O framework exporta apenas parte da sua API pelo `src/lib/fw/index.ts`.

## Preferir

- `defineModel`
- `CrudListPage`
- `CrudEditPage`
- `CrudListTab`
- `CrudEditTab`
- `CrudLayout`
- `CrudTabs`
- `CrudProvider`
- tipos exportados pelo index

## Deep imports que ainda aparecem

Alguns módulos são consumidos diretamente no projeto, como:

- `CrudHeader`
- `useFetch`
- `useFetchById`
- `handleApiError`
- `SortableList`

## Regra prática

Se a documentação precisar ser estável para consumo externo, priorize o que já sai pelo `index.ts`.
