# Radio

Campo de seleção única exibido como grupo de radio buttons.

## Como usar

```ts
gender: {
  label: 'Gênero',
  type: 'radio',
  config: {
    edit: true,
    list: true,
    require: true,
    itens: [
      { value: 'm', label: 'Masculino' },
      { value: 'f', label: 'Feminino' },
    ],
  },
}
```

## Propriedades da config

`require`
: Campo obrigatório.

`placeholder?`
: Texto auxiliar quando aplicável.

`itens`
: Lista de opções exibidas como radios.

## Observação

O valor armazenado é uma `string` simples.
