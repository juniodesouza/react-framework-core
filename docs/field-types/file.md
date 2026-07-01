# File

Campo de upload com preview, remoção e opção de crop.

## Como usar

```ts
banner: {
  label: 'Banner',
  type: 'file',
  config: {
    edit: true,
    list: false,
    require: true,
    acceptedFiles: {
      'image/*': ['.png', '.jpg', '.jpeg'],
    },
    crop: { aspect: 'landscape' },
  },
}
```

## Propriedades da config

`require`
: Campo obrigatório.

`placeholder?`
: Texto exibido quando não há arquivo.

`container?`
: Container do storage. Se omitido, usa a rota do model.

`acceptedFiles?`
: Mapa de MIME type para extensões aceitas.

`crop?`
: Habilita recorte antes do upload.

`multilanguage?`
: Salva uma versão por idioma.

`maxSize?`
: Limite máximo de tamanho em bytes.

## Observação

Quando o valor é uma imagem, o campo exibe preview usando a URL do storage.
