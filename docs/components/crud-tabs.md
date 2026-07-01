# CrudTabs

`CrudTabs` monta abas com estado interno de navegação e montagem lazy dos conteúdos.

## Tipo `Tabs`

Mapa de chaves para:

- `label`
- `component`
- `disabled?`
- `hidden?`

## Observação

As tabs não exibidas continuam existindo no objeto, mas não aparecem na interface.

## Como usar

```tsx
<CrudTabs
  tabs={{
    info: { label: 'Informações', component: <InfoTab /> },
    settings: { label: 'Configurações', component: <SettingsTab /> },
  }}
/>
```

## Comportamento

- a primeira aba do objeto é aberta por padrão
- o conteúdo das tabs é montado conforme o usuário navega
- tabs desabilitadas continuam visíveis, mas não clicáveis
