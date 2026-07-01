# useCrudListTab

Hook disponível dentro do contexto de `CrudListTab`.

## Exposição atual

- `setDescription(description)`
- `onCancel()`
- `onComplete(params)`
- `editId`
- `route`

## Como usar

```tsx
const MyListController: CrudController = () => {
  const { setDescription, editId, onCancel } = useCrudListTab()

  useEffect(() => {
    setDescription(editId ? 'Editando registro.' : 'Lista principal.')
  }, [editId, setDescription])

  return null
}
```

## Detalhes

`setDescription(description)`
: Define a descrição do cabeçalho da listagem em tab.

`onCancel()`
: Fecha o drawer/form de edição.

`onComplete(params)`
: Finaliza o fluxo de edição e controla se o form permanece aberto.

`editId`
: ID do item que está em edição.

`route`
: Rota resolvida da tela tabulada.
