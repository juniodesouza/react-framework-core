# CrudLayout

`CrudLayout` centraliza título, descrição e ações de página.

## API

- `title`
- `actions?`
- `children`

## Hook associado

`useCrudLayout` expõe:

- `setDescription`
- `setTitle`
- `setPageAction`
- `removePageAction`

## Como usar

```tsx
<CrudLayout title="Clientes">
  <ClientListController />
</CrudLayout>
```

## Props detalhadas

`children`
: Conteúdo principal renderizado abaixo do cabeçalho.

`title`
: Título inicial da página.

`actions?`
: Elemento opcional renderizado à direita do cabeçalho.

## Exemplo de ação de página

```tsx
const Controller: CrudController = () => {
  const { setPageAction } = useCrudLayout()

  useEffect(() => {
    setPageAction('sync', {
      icon: <RefreshCcw />,
      label: 'Sincronizar',
      onClick: () => console.log('sync'),
    })
  }, [setPageAction])

  return null
}
```
