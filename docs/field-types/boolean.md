# Boolean

Campo booleano representado por switch.

## Como usar

```ts
isActive: {
  label: 'Ativo',
  type: 'boolean',
  config: {
    edit: true,
    list: true,
    default: true,
    labelTrue: 'Sim',
    labelFalse: 'Não',
  },
}
```

## Propriedades da config

`require?`
: Aceito pelo contrato, mas normalmente não é necessário para booleanos.

`labelTrue?`
: Texto exibido quando o valor é `true`.

`labelFalse?`
: Texto exibido quando o valor é `false`.

`default`
: Valor inicial obrigatório.
