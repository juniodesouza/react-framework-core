# TextEditor

Editor rico com suporte a formatação, imagens, vídeos e multilanguage.

## Como usar

```ts
content: {
  label: 'Conteúdo',
  type: 'texteditor',
  config: {
    edit: true,
    list: false,
    require: true,
    rows: 8,
  },
}
```

## Propriedades da config

`require`
: Campo obrigatório.

`placeholder?`
: Texto exibido no editor.

`rows?`
: Tamanho sugerido da área do editor.

`inputType?`
: Aceita `multilanguage`.

## Observação

Imagens são enviadas para o storage usando o container da rota atual.
