# useCrudEditTab

Hook disponível dentro do contexto de `CrudEditTab`.

## Exposição atual

- `setDescription(description)`

## Como usar

```tsx
const MyEditController: CrudController = () => {
  const { setDescription } = useCrudEditTab()

  useEffect(() => {
    setDescription('Preencha os dados abaixo.')
  }, [setDescription])

  return null
}
```

## Detalhes

`setDescription(description)`
: Define a descrição exibida no cabeçalho da aba de edição.
