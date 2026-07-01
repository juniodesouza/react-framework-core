# useCrudList

Hook de customização da listagem.

## Métodos

- `onRefreshTable(callback)`
- `refreshTable()`
- `setOpenFilter(open)`
- `onRefetchTable(callback)`
- `setTableAction(name, action)`
- `setTableRowAction(name, action)`
- `setFieldFormatter(fieldName, callback)`
- `setFilterAutoCompleteDependency(field, callback)`
- `setDeleteDialogContent(content)`
- `onAfterDelete(callback)`

## Uso

É o hook usado para adicionar ações, formatar colunas e ajustar o comportamento da tabela.

## Como usar

```tsx
const ClientListController: CrudController = () => {
  const {
    setTableAction,
    setTableRowAction,
    setFieldFormatter,
    setDeleteDialogContent,
  } = useCrudList(ClientModel)

  useEffect(() => {
    setTableAction('export', {
      icon: <Download />,
      label: 'Exportar',
      onClick: () => console.log('export'),
    })

    setTableRowAction('approve', {
      icon: <Check />,
      label: 'Aprovar',
      onClick: (id) => console.log(id),
    })

    setFieldFormatter('status', ({ value }) => (
      <span>{value === 'active' ? 'Ativo' : 'Inativo'}</span>
    ))

    setDeleteDialogContent({
      title: 'Excluir cliente',
      description: 'Essa ação não pode ser desfeita.',
    })
  }, [setDeleteDialogContent, setFieldFormatter, setTableAction, setTableRowAction])

  return null
}
```

## Métodos

`onRefreshTable(callback)`
: Registra um callback chamado toda vez que a tabela atualiza.

`refreshTable()`
: Força refresh manual da lista.

`setOpenFilter(open)`
: Abre ou fecha o painel de filtros.

`onRefetchTable(callback)`
: Registra callback para executar quando a query refaz a consulta.

`setTableAction(name, action)`
: Adiciona ação global na toolbar da tabela.

`setTableRowAction(name, action)`
: Adiciona ação por linha.

`setFieldFormatter(fieldName, callback)`
: Registra um formatador de célula para um campo.

`setFilterAutoCompleteDependency(field, callback)`
: Define dependência de filtro para campos autocomplete.

`setDeleteDialogContent(content)`
: Personaliza título e descrição do modal de exclusão.

`onAfterDelete(callback)`
: Executa uma callback após exclusão bem-sucedida.
