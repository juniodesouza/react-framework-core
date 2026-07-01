# CrudEdit

`CrudEdit` é a base programática do formulário de criação/edição.

## Responsabilidades

- carregar dados do registro
- validar e enviar o formulário
- expor hooks de customização
- gerenciar tabs, campos e comportamento condicional

## Como usar

```tsx
<CrudEdit model={ClientModel}>
  <ClientEditController />
</CrudEdit>
```

## Props detalhadas

`children`
: Controlador do formulário. É o lugar correto para usar `useCrudEdit`.

`model`
: Modelo usado para descobrir rota, permissões e campos.

`id?`
: ID do registro. Quando presente, o framework entra em modo edição.

`tabs?`
: Abas adicionais além da aba principal de informações.

`onCancel?`
: Callback executado ao cancelar a operação.

`onComplete?`
: Callback executado após salvar com sucesso. Recebe o `id` salvo e `shoudKeepOnEdit`.

## Exemplo de customização

```tsx
const ClientEditController: CrudController = () => {
  const { onBeforeSave, setFieldLabel } = useCrudEdit(ClientModel)

  useEffect(() => {
    setFieldLabel('name', 'Nome completo')
    onBeforeSave(async (data) => Boolean(data.name))
  }, [onBeforeSave, setFieldLabel])

  return null
}
```

## Quando usar

Use quando precisar montar a edição manualmente ou complementar `CrudEditPage`.
