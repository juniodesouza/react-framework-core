# Select

Campo de seleção com itens simples ou agrupados.

## Como usar

```ts
status: {
  label: 'Status',
  type: 'select',
  config: {
    edit: true,
    list: true,
    require: true,
    itens: [
      { value: 'active', label: 'Ativo' },
      { value: 'inactive', label: 'Inativo' },
    ],
  },
}
```

## Propriedades da config

`require`
: Campo obrigatório.

`placeholder?`
: Texto exibido quando nenhum valor está selecionado.

`itens`
: Lista de opções simples. Pelo menos um item é obrigatório.

`groups`
: Lista de grupos com itens. Não pode ser usada junto com `itens`.

## Observação

O valor armazenado é a `string` do item selecionado.

Quando `require` é `false`, o select inclui a opção "Nenhum", que armazena `null`.
