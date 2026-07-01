# Contratos de API

O framework assume uma API com alguns formatos previsíveis.

## Listagem

O endpoint de listagem deve responder com algo equivalente a:

```ts
{
  data: unknown[]
  total: number
  totalPages: number
}
```

## Edição

O endpoint de create/update deve retornar ao menos:

- `id`
- `createdAt`
- `updatedAt`

## Autocomplete

O endpoint de autocomplete retorna uma lista de opções com:

- `id`
- `label`

## Upload

O upload de arquivo retorna o nome salvo no storage.

## Erros

Quando a API envia `code`, o framework tenta usar esse código para exibir uma mensagem específica.
