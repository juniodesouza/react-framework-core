# Comportamento Condicional

Alguns campos podem ser alterados dinamicamente a partir dos hooks de edição e listagem.

## O que pode mudar em runtime

- visibilidade do campo
- label
- config parcial
- configuração de tab
- botão de submit/cancel

## Exemplo

```tsx
const Controller: CrudController = () => {
  const { onEditInit, setFieldVisibility, setTabConfig } = useCrudEdit(Model)

  useEffect(() => {
    onEditInit(() => {
      setFieldVisibility('internalCode', false)
      setTabConfig('settings', { hidden: true })
    })
  }, [onEditInit, setFieldVisibility, setTabConfig])

  return null
}
```
