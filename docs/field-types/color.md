# Color

Campo de cor com input textual e color picker.

## Como usar

```ts
primaryColor: {
  label: 'Cor principal',
  type: 'color',
  config: {
    edit: true,
    list: true,
    require: true,
    placeholder: '#FF0000',
  },
}
```

## Propriedades da config

`require`
: Campo obrigatório.

`placeholder?`
: Texto exibido no input.

## Observação

O valor deve ser uma cor hexadecimal.
