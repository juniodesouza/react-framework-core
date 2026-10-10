# useCrudLayout

Hook de customização do layout da página.

## Métodos

- `setDescription(description)`
- `setTitle(title)`
- `setPageAction(name, action)`
- `removePageAction(name)`

## Uso

Geralmente é usado dentro de um componente filho renderizado por `CrudListPage` ou `CrudEditPage`.

## Como usar

```tsx
const ClientListController: CrudController = () => {
   const { setDescription, setPageAction } = useCrudLayout()

   useEffect(() => {
      setDescription('Lista de clientes cadastrados.')
      setPageAction('export', {
         icon: <Download />,
         label: 'Exportar',
         onClick: () => console.log('export'),
      })
   }, [setDescription, setPageAction])

   return null
}
```

## Detalhes

`setDescription(description)`
: Define o texto abaixo do título da página.

`setTitle(title)`
: Sobrescreve o título mostrado no cabeçalho.

`setPageAction(name, action)`
: Adiciona uma ação de página com chave única.

`removePageAction(name)`
: Remove uma ação previamente registrada.
