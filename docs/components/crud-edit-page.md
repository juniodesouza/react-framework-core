# CrudEditPage

`CrudEditPage` é a entrada pronta para criar ou editar registros.

## O que faz

- resolve se a tela está em modo create ou edit
- aplica controle de permissão
- renderiza o layout da página
- injeta `CrudEdit` com navegação de cancelamento e conclusão

## Props

- `children`
- `model`
- `tabs?`

## Uso típico

Use quando a tela segue o fluxo padrão de formulário do framework.
