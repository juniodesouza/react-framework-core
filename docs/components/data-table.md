# DataTable

`DataTable` é a base da listagem tabular do framework.

## O que ele controla

- paginação
- busca
- filtros da tabela
- ações de toolbar e linha
- refresh manual

## API principal

- `fields`
- `route`
- `filters?`
- `tableActions?`
- `rowActions?`
- `fieldFormatters?`
- `filterAutoCompleteDependencies?`
- `onRefreshTable?`
- `onRefetchTable?`

## Hook associado

`useDataTable` permite acessar o estado da tabela por contexto.

## Como usar

```tsx
<DataTable
  fields={ClientModel.fields}
  route="clients"
  filters={{ search: '', currentPage: 1, pageSize: 15 }}
/>
```

## Props detalhadas

`fields`
: Campos que vão aparecer na tabela e nos filtros.

`route`
: Rota base usada para buscar a lista.

`filters?`
: Estado inicial da tabela. Quando omitido, o componente usa os filtros padrão.

`tableActions?`
: Ações globais renderizadas na toolbar.

`rowActions?`
: Ações por linha, como editar, excluir ou ações customizadas.

`fieldFormatters?`
: Formatadores de célula por campo.

`filterAutoCompleteDependencies?`
: Dependências usadas para montar filtros de autocomplete.

`onRefreshTable?`
: Callback chamado sempre que a tabela atualiza seus filtros/estado.

`onRefetchTable?`
: Callback chamado quando a query é refetch manualmente.

## Comportamento

- busca via query string
- paginação por `page` e `size`
- filtros de coluna transformados em `where`
- autocomplete de filtro respeita dependências
- erros da API exibem toast via `handleApiError`

## Exemplo de formatador

```tsx
const { setFieldFormatter } = useCrudList(ClientModel)

setFieldFormatter('status', ({ value }) => (
  <Badge variant={value === 'active' ? 'success' : 'secondary'}>
    {value === 'active' ? 'Ativo' : 'Inativo'}
  </Badge>
))
```
