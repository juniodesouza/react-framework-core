# CrudEditTab

`CrudEditTab` complementa `CrudListTab` e renderiza o formulário em uma região dedicada da tela.

## Responsabilidades

- renderizar cabeçalho contextual
- reaproveitar o `editId` controlado pelo `CrudListTab`
- manter o formulário sincronizado com a edição em tab

## Como usar

```tsx
<CrudEditTab model={Model}>
  <MyEditController />
</CrudEditTab>
```

## Props detalhadas

`children`
: Controlador do formulário da aba.

`model`
: Modelo da entidade.

`tabs?`
: Abas adicionais além do formulário principal.

## Exemplo

```tsx
const MyEditController: CrudController = () => {
  const { setDescription } = useCrudEditTab()

  useEffect(() => {
    setDescription('Preencha os dados abaixo.')
  }, [setDescription])

  return null
}
```
