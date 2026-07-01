# CrudList

`CrudList` é a base programática da listagem.

## Responsabilidades

- controlar ações de toolbar e ações por linha
- disparar refresh da tabela
- lidar com exclusão
- expor customizações via contexto

## Como usar

```tsx
<CrudList
  model={ClientModel}
  onEdit={(id) => navigate(`/app/clients/${id}/edit`)}
  onRefresh={(filters) => console.log(filters)}
  filters={{
    search: '',
    currentPage: 1,
    pageSize: 15,
  }}
>
  <ClientListController />
</CrudList>
```

## Props detalhadas

`children`
: Controlador renderizado dentro do contexto da listagem. Use esse filho para chamar `useCrudList`.

`model`
: Modelo da entidade exibida.

`onEdit(id)`
: Callback executado quando o usuário clica em editar em uma linha.

`onRefresh(filters)`
: Recebe os filtros atuais da tabela sempre que a listagem é atualizada.

`filters`
: Estado inicial da tabela, incluindo busca, paginação, ordenação e filtros fixos.

## Exemplo de customização

```tsx
const ClientListController: CrudController = () => {
  const { setTableAction, setFieldFormatter } = useCrudList(ClientModel)

  useEffect(() => {
    setTableAction('export', {
      icon: <Download />,
      label: 'Exportar',
      onClick: () => console.log('exportar'),
    })

    setFieldFormatter('status', ({ value }) => (
      <span>{value === 'active' ? 'Ativo' : 'Inativo'}</span>
    ))
  }, [setFieldFormatter, setTableAction])

  return null
}
```

## Quando usar

Use quando precisar controlar a listagem com mais detalhe do que `CrudListPage` oferece.
