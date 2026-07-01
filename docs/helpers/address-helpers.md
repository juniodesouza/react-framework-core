# Address Helpers

Esses helpers encapsulam o fluxo de endereço usado pelo input de `string` com `inputType: 'address'`.

## Funções

`formatAddressToDisplay(addr)`
: Converte um endereço estruturado em texto legível.

`addressToStorage(addr)`
: Serializa o endereço em JSON para armazenamento no formulário.

`addressFromStorage(value)`
: Desserializa o valor salvo e retorna um objeto de endereço.

## `AddressDialog`

Dialog usado para editar endereço estruturado.

### Props

- `open`
- `onOpenChange`
- `initialData`
- `onSave`
- `disabled?`

### Como usar

```tsx
<AddressDialog
  open={open}
  onOpenChange={setOpen}
  initialData={addressFromStorage(value)}
  onSave={(data) => onChange(addressToStorage(data))}
/>
```

### Campos do formulário

- `cep`
- `street`
- `number`
- `complement`
- `neighborhood`
- `city`
- `state`

### Comportamento

- busca endereço automaticamente ao digitar um CEP válido
- preenche rua, bairro, cidade e estado quando a consulta responde
- exige campos mínimos antes de salvar
