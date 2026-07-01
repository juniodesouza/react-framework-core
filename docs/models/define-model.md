# defineModel

`defineModel` serve para preservar o tipo do objeto do model sem adicionar lógica extra.

```ts
export const ClientModel = defineModel<ClientModelType>({
  label: 'Clientes',
  route: 'clients',
  settings: {
    create: true,
    edit: true,
    delete: true,
  },
  fields: { ... },
})
```

## Por que usar

- mantém inferência de tipos no model
- deixa a declaração do model explícita
- evita wrapper semântica desnecessária

## Quando não precisa

Se o objeto já estiver inferido corretamente e não houver necessidade de reforçar o tipo genérico, o helper não muda o valor em runtime. Mesmo assim, o uso é o padrão recomendado para documentar intenção e manter o contrato estável.
