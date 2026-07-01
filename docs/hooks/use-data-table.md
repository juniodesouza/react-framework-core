# useDataTable

Hook de leitura do estado interno da tabela.

## Estado exposto

- `isLoading`
- `data`
- `search`
- `currentPage`
- `pageSize`
- `totalRecords`
- `totalPages`
- `fields`
- `tableActions`
- `rowActions`
- `fieldFormatters`
- `filterAutoCompleteDependencies`
- `route`
- `tableFilters`
- `openFilter`

## Como usar

```tsx
const ToolbarSummary = () => {
  const { totalRecords, currentPage, pageSize } = useDataTable()
  return <span>{totalRecords} registros</span>
}
```

## Observação

Esse hook é leitura de estado. Ele não substitui `useCrudList` para customização de ações.
