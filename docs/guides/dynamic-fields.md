# Campos Dinâmicos

Use o `useCrudEdit` para alterar campos em runtime.

## Exemplos de uso

```tsx
const Controller: CrudController = () => {
  const { onEditInit, setFieldVisibility, setFieldLabel } = useCrudEdit(ClientModel)

  useEffect(() => {
    onEditInit(() => {
      setFieldVisibility('internalCode', false)
      setFieldLabel('name', 'Nome completo')
    })
  }, [onEditInit, setFieldLabel, setFieldVisibility])

  return null
}
```

## O que pode ser alterado

- visibilidade
- label
- config parcial
- botões do formulário
- tab atual
