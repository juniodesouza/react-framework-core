# Date

Campo de data com input mascarado e seletor de calendário.

## Como usar

```ts
birthday: {
  label: 'Nascimento',
  type: 'date',
  config: {
    edit: true,
    list: true,
    require: true,
    placeholder: 'DD/MM/AAAA',
  },
}
```

## Propriedades da config

`require`
: Campo obrigatório.

`placeholder?`
: Texto exibido no input.

`minDate?`
: Data mínima permitida.

`maxDate?`
: Data máxima permitida.

## Observação

O valor trafega como `Date` no formulário.
