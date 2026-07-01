# Ações Customizadas

O framework permite adicionar ações globais e por linha na listagem.

## Ação de toolbar

```tsx
const Controller: CrudController = () => {
  const { setTableAction } = useCrudList(ClientModel)

  useEffect(() => {
    setTableAction('export', {
      icon: <Download />,
      label: 'Exportar',
      onClick: () => console.log('export'),
    })
  }, [setTableAction])

  return null
}
```

## Ação por linha

```tsx
const Controller: CrudController = () => {
  const { setTableRowAction } = useCrudList(ClientModel)

  useEffect(() => {
    setTableRowAction('approve', {
      icon: <Check />,
      label: 'Aprovar',
      onClick: (id) => console.log(id),
    })
  }, [setTableRowAction])

  return null
}
```

## Observação

As ações respeitam permissões. Se o usuário não tiver acesso, a ação não aparece.
# Ações Customizadas

O framework permite adicionar ações globais e por linha na listagem.

## Ação de toolbar

```tsx
const Controller: CrudController = () => {
  const { setTableAction } = useCrudList(ClientModel)

  useEffect(() => {
    setTableAction('export', {
      icon: <Download />,
      label: 'Exportar',
      onClick: () => console.log('export'),
    })
  }, [setTableAction])

  return null
}
```

## Ação por linha

```tsx
const Controller: CrudController = () => {
  const { setTableRowAction } = useCrudList(ClientModel)

  useEffect(() => {
    setTableRowAction('approve', {
      icon: <Check />,
      label: 'Aprovar',
      onClick: (id) => console.log(id),
    })
  }, [setTableRowAction])

  return null
}
```

## Observação

As ações respeitam permissões. Se o usuário não tiver acesso, a ação não aparece.
