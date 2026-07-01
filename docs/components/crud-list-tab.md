# CrudListTab

`CrudListTab` renderiza uma listagem dentro de um fluxo com abas ou drawer de edição.

## Responsabilidades

- reaproveitar a listagem dentro de uma tela tabulada
- abrir um form lateral ao criar ou editar
- publicar refresh entre lista e edição via mediator

## Como usar

```tsx
<CrudListTab
  model={Model}
  form={{ component: <MyEditForm />, size: 'lg' }}
>
  <MyListController />
</CrudListTab>
```

## Props detalhadas

`children`
: Controlador da listagem dentro da aba.

`model`
: Model base da listagem.

`form`
: Configuração do drawer de edição. `component` é obrigatório; `size` pode ser `md`, `lg` ou `full`.

`orderBy?`
: Ordenação inicial da lista.

`pageSize?`
: Tamanho inicial da paginação.

`where?`
: Filtro fixo aplicado à consulta.

## Exemplo

```tsx
const MyListController: CrudController = () => {
  const { setDescription } = useCrudListTab()

  useEffect(() => {
    setDescription('Itens vinculados ao cadastro principal.')
  }, [setDescription])

  return null
}
```

## Quando usar

Use em telas onde a edição acontece sem sair da listagem principal.
