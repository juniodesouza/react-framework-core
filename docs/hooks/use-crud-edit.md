# useCrudEdit

Hook de customização do formulário de edição.

## Métodos

- `getFormType()`
- `getValues()`
- `setValue(field, value)`
- `getValue(field)`
- `onBeforeSave(callback)`
- `onAfterSave(callback)`
- `onCreateInit(callback)`
- `onEditInit(callback)`
- `onFieldChange(field, callback)`
- `setFieldVisibility(field, value)`
- `setFieldLabel(field, value)`
- `setFieldConfig(field, config)`
- `setAutoCompleteDependency(field, callback)`
- `getFieldOptions(field)`
- `getFieldOption(field, value)`
- `setTabConfig(tab, config)`
- `setShowButtonSubmit(show)`
- `setShowButtonCancel(show)`
- `setFormDivider(field, label)`
- `setAfterFieldComponent(field, component)`
- `submit()`
- `isSending`

## Como usar

```tsx
const ClientEditController: CrudController = () => {
   const { onCreateInit, onEditInit, setFieldConfig } = useCrudEdit(ClientModel)

   useEffect(() => {
      onCreateInit(() => {
         console.log('modo criação')
      })

      onEditInit(() => {
         setFieldConfig('name', { disabled: true })
      })
   }, [onCreateInit, onEditInit, setFieldConfig])

   return null
}
```

## Detalhes

`getFormType()`
: Retorna `create` ou `edit`.

`getValues()`
: Retorna todos os valores atuais do formulário.

`setValue(field, value)`
: Define o valor de um campo.

`getValue(field)`
: Lê o valor atual de um campo.

`onBeforeSave(callback)`
: Executa lógica antes do submit. Se retornar `false`, o save é interrompido.

`onAfterSave(callback)`
: Executa lógica após salvar com sucesso. Se retornar `false`, o fluxo de conclusão é interrompido.

`onCreateInit(callback)`
: Callback executada quando o formulário está em modo criação.

`onEditInit(callback)`
: Callback executada quando o formulário carrega um registro existente.

`onFieldChange(field, callback)`
: Observa mudanças de um campo específico.

`setFieldVisibility(field, value)`
: Mostra ou oculta o campo no formulário.

`setFieldLabel(field, value)`
: Sobrescreve o label do campo.

`setFieldConfig(field, config)`
: Faz merge parcial na config do campo.

`setAutoCompleteDependency(field, callback)`
: Define dependência para autocomplete no formulário.

`getFieldOptions(field)`
: Retorna os itens do campo select.

`getFieldOption(field, value)`
: Retorna um item específico do select.

`setTabConfig(tab, config)`
: Habilita, desabilita ou oculta abas.

`setShowButtonSubmit(show)`
: Exibe ou oculta o botão de salvar.

`setShowButtonCancel(show)`
: Exibe ou oculta o botão de cancelar.

`setFormDivider(field, label)`
: Insere um divisor visual antes do campo.

`setAfterFieldComponent(field, component)`
: Renderiza um componente logo após o campo no grid (12 colunas; quem chama define o `col-span-*`). Passe `null` para remover.

`submit()`
: Dispara o submit do formulário (validação Zod + save), igual ao botão Salvar.

`isSending`
: Indica se o save está em andamento.
