# Password

Campo de senha com suporte a critérios de validação.

## Como usar

```ts
password: {
  label: 'Senha',
  type: 'password',
  config: {
    edit: true,
    list: false,
    require: true,
    placeholder: 'Digite a senha',
    criteria: [
      { reg: /.{8,}/, label: 'Mínimo de 8 caracteres' },
      { reg: /[A-Z]/, label: 'Uma letra maiúscula' },
    ],
  },
}
```

## Propriedades da config

`require`
: Campo obrigatório.

`placeholder?`
: Texto exibido no input.

`criteria?`
: Lista de regras para validação visual e de formulário.
