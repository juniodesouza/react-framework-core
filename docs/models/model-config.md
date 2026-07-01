# ModelConfig

`ModelConfig` é o contrato base de qualquer entidade gerenciada pelo framework.

## Campos obrigatórios

- `label`: título exibido na interface
- `route`: rota base do recurso
- `settings`: permissões de criação, edição e exclusão
- `fields`: definição dos campos do formulário e da listagem

## `settings`

- `create`: habilita a ação de criar
- `edit`: habilita a ação de editar
- `delete`: habilita a ação de excluir

## `fields`

Cada chave de `fields` representa um campo do CRUD. O valor precisa declarar:

- `label`
- `type`
- `config`

## Exemplo completo

```ts
const ClientModel = defineModel<ClientModelType>({
  label: 'Clientes',
  route: 'clients',
  settings: {
    create: true,
    edit: true,
    delete: true,
  },
  fields: {
    name: {
      label: 'Nome',
      type: 'string',
      config: {
        edit: true,
        list: true,
        require: true,
        size: 6,
      },
    },
  },
})
```
