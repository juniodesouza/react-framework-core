# Autocomplete

Campo de busca e seleção remota.

## Como usar

```ts
clientId: {
  label: 'Cliente',
  type: 'autocomplete',
  config: {
    edit: true,
    list: true,
    require: true,
    placeholder: 'Pesquise um cliente',
    size: 6,
  },
}
```

## Propriedades da config

`require`
: Campo obrigatório.

`search?`
: Habilita uso em busca/filtros.

`placeholder?`
: Texto exibido no campo.

`path?`
: Sobrescreve o caminho de autocomplete quando o nome do campo não deve ser usado diretamente.

`fieldsToShow?`
: Campos extras exibidos junto da label.

## Comportamento

- carrega sugestões com debounce
- aceita dependências de outros campos
- armazena objeto com `id` e `label`
