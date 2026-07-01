# Number

Campo numérico inteiro.

## Como usar

```ts
quantity: {
  label: 'Quantidade',
  type: 'number',
  config: {
    edit: true,
    list: true,
    require: true,
    size: 3,
    min: 1,
  },
}
```

## Propriedades da config

`require`
: Define obrigatoriedade.

`placeholder?`
: Texto exibido no input.

`min?`
: Valor mínimo permitido.

`max?`
: Valor máximo permitido.

`suffix?`
: Texto renderizado à direita do campo.

## Observação

O input aceita apenas dígitos e converte o valor para `number`.
