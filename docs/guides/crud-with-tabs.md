# CRUD com Tabs

Use este padrão quando o formulário crescer e precisar ser dividido em seções.

## Exemplo

```tsx
const tabs: Tabs = {
  basic: {
    label: 'Informações',
    component: <BasicTab />,
  },
  settings: {
    label: 'Configurações',
    component: <SettingsTab />,
  },
}

export function ClientEdit() {
  return (
    <CrudEditPage model={ClientModel} tabs={tabs}>
      <ClientEditController />
    </CrudEditPage>
  )
}
```

## Quando usar

- quando houver blocos de campos independentes
- quando partes do formulário dependem do `id` já existente
- quando a edição precisar de contexto extra fora da aba principal
