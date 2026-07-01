# String

Campo de texto livre, usado para nomes, e-mails, documentos, telefones e valores com máscara.

## Como usar

```ts
name: {
  label: 'Nome',
  type: 'string',
  config: {
    edit: true,
    list: true,
    require: true,
    size: 6,
    placeholder: 'Digite o nome',
  },
}
```

## Propriedades da config

`require`
: Define se o campo é obrigatório.

`search?`
: Marca o campo para busca global na listagem.

`placeholder?`
: Texto exibido no input.

`inputType?`
: Define validação ou comportamento especial. Valores aceitos: `cnpj`, `cpf`, `document`, `email`, `phone`, `cep`, `multilanguage`, `url`, `address`.

`mask?`
: Máscara customizada quando `inputType` for `custom`.

`suffix?`
: Texto renderizado à direita do input.

`charCount?`
: Exibe contador de caracteres.

`maxLength?`
: Limite máximo de caracteres.

## Comportamentos especiais

- `document` alterna entre CPF e CNPJ conforme o tamanho digitado
- `phone` alterna entre telefone fixo e celular
- `multilanguage` serializa o texto por idioma
- `address` abre um diálogo de endereço e armazena o valor serializado

## Exemplo com máscara customizada

```ts
code: {
  label: 'Código',
  type: 'string',
  config: {
    edit: true,
    list: true,
    require: true,
    inputType: 'custom',
    mask: 'aaa-9999',
    size: 4,
  },
}
```
