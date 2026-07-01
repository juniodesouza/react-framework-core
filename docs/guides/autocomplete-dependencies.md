# Dependências de Autocomplete

Alguns autocompletes dependem do valor de outros campos.

## Exemplo

```tsx
const Controller: CrudController = () => {
  const { setAutoCompleteDependency } = useCrudEdit(ClientModel)

  useEffect(() => {
    setAutoCompleteDependency('methodId', (data) => {
      const gateway = data.organizationGatewayId as { id: number } | null

      if (!gateway) {
        return { _message: 'Selecione um gateway primeiro' }
      }

      return {
        gatewayId: gateway.id,
      }
    })
  }, [setAutoCompleteDependency])

  return null
}
```

## Comportamento

- a dependência pode bloquear o carregamento
- o callback pode retornar parâmetros extras para a consulta
- `_message` exibe mensagem no input em vez de buscar opções
