# Checkbox

Campo de seleção múltipla exibido como grupo de checkboxes.

## Como usar

```ts
tags: {
  label: 'Tags',
  type: 'checkbox',
  config: {
    edit: true,
    list: true,
    require: false,
    itens: [
      { value: 'vip', label: 'VIP' },
      { value: 'newsletter', label: 'Newsletter' },
    ],
  },
}
```

## Propriedades da config

`require`
: Indica que ao menos uma opção precisa ser selecionada.

`placeholder?`
: Texto auxiliar opcional.

`itens`
: Lista de opções disponíveis.

## Observação

O valor do campo é um array de strings.
