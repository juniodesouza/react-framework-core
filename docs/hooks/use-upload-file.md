# useUploadFile

Hook para upload de arquivo com feedback de progresso.

## Assinatura

```ts
useUploadFile(container)
```

## Retorno

- `progress`
- `uploadFile(file)`
- `isUploading`

## Como usar

```tsx
const { uploadFile, isUploading, progress } = useUploadFile('clients')
```

## Detalhes

`container`
: Nome do container usado na URL de upload.

`uploadFile(file)`
: Faz upload do arquivo e retorna o nome salvo no storage.

`progress`
: Percentual de upload atual, ou `null` quando não há upload em andamento.

`isUploading`
: Indica se há upload em andamento.
