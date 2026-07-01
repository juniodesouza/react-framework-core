# Float

Campo numérico decimal.

## Como usar

```ts
price: {
  label: 'Preço',
  type: 'float',
  config: {
    edit: true,
    list: true,
    require: true,
    decimalPlaces: 2,
  },
}
```

## Propriedades da config

`require`
: Campo obrigatório.

`placeholder?`
: Texto exibido no input.

`decimalPlaces`
: Quantidade de casas decimais.

`suffix?`
: Texto exibido à direita do campo.
# Float

Campo numérico decimal.

## Como usar

```ts
price: {
  label: 'Preço',
  type: 'float',
  config: {
    edit: true,
    list: true,
    require: true,
    decimalPlaces: 2,
    suffix: 'kg',
  },
}
```

## Propriedades da config

`require`
: Campo obrigatório.

`placeholder?`
: Texto exibido no input.

`decimalPlaces`
: Quantidade de casas decimais permitidas.

`suffix?`
: Texto exibido à direita do valor.
