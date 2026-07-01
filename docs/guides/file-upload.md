# Upload de Arquivos

O framework suporta upload com preview, remoção e crop.

## Exemplo de config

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
    maxSize: 10 * 1024 * 1024,
  },
}
```

## O que o usuário vê

- área clicável para upload
- preview quando o arquivo é imagem
- botão de remover quando já existe valor
- feedback de progresso durante upload

## Observação

Quando `multilanguage` estiver ativo, o valor é salvo por idioma.
