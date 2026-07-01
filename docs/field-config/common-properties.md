# Propriedades Comuns

Todo campo deriva de `FieldConfig`, que concentra os controles comuns de exibição e layout.

## Propriedades comuns

- `edit`
- `list`
- `filter?`
- `show?`
- `size?`
- `disabled?`
- `description?`

## Regra prática

`edit` e `show` controlam o formulário, `list` controla a listagem e `filter` participa da barra de filtros.

## Detalhes das propriedades

`edit`
: Exibe o campo no formulário de edição/criação.

`list`
: Exibe o campo na listagem.

`filter?`
: Inclui o campo no painel de filtros da listagem.

`show?`
: Controla a exibição do campo em runtime. Em geral começa igual a `edit`.

`size?`
: Define a largura do campo no grid de 12 colunas.

`disabled?`
: Desabilita a interação com o campo.

`description?`
: Texto auxiliar exibido abaixo do campo.

## Exemplo

```ts
config: {
  edit: true,
  list: true,
  filter: true,
  show: true,
  size: 6,
  disabled: false,
  description: 'Texto auxiliar',
}
```
