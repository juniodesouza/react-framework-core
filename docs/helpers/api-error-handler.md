# handleApiError

`handleApiError` traduz erros de API em mensagens amigáveis para o usuário.

## Como usar

```ts
try {
  await api.post('/clients', payload)
} catch (error) {
  handleApiError(error)
}
```

## Comportamento

- identifica erros `AxiosError`
- tenta usar o `code` retornado pela API
- cai para mensagens por status HTTP quando não há `code`
- exibe toast de perigo
- registra o erro no console para debugging

## Mensagens conhecidas

O helper combina mensagens padrão com códigos do projeto, como:

- `USER_NOT_FOUND`
- `USER_EMAIL_EXISTS`
- `PERMISSION_DENIED`
- `UNIQUE_CONSTRAINT_VIOLATION`

## Quando usar

Use em mutations, fetches e fluxos assíncronos que falham na camada de API.
