# CrudHeader

`CrudHeader` é o cabeçalho visual usado pelo framework para páginas e seções.

## Props

- `title`
- `description?`
- `actions?`
- `className?`

## Como usar

```tsx
<CrudHeader
  title="Clientes"
  description="Cadastro principal"
  actions={<Button>Novo</Button>}
/>
```

## Detalhes das props

`title`
: Título principal exibido em destaque.

`description?`
: Texto auxiliar abaixo do título.

`actions?`
: Área à direita para botões ou controles.

`className?`
: Classes extras para ajustar espaçamento ou alinhamento.
