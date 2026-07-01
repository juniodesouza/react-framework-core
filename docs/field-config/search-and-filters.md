# Busca e Filtros

O framework distingue busca geral da listagem e filtros de colunas.

## Conceitos

- `search`: busca textual global em campos marcados como pesquisáveis
- `filter`: campo disponível no painel de filtros
- dependências de autocomplete: um campo pode montar seu filtro com base no valor de outro

## Como funciona na prática

- campos com `search: true` entram na busca global da tabela
- campos com `filter: true` aparecem no painel de filtros
- autocomplete pode receber dependências calculadas a partir de outros campos do formulário ou da tabela

## Exemplo de filtro

```ts
status: {
  label: 'Status',
  type: 'select',
  config: {
    edit: true,
    list: true,
    filter: true,
    require: false,
    itens: [
      { value: 'active', label: 'Ativo' },
      { value: 'inactive', label: 'Inativo' },
    ],
  },
}
```
