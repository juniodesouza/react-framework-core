# Rotas e Permissões

O framework usa `route` como a identidade principal do model.

## Convenções

- `route` define a URL da listagem e da edição
- a permissão é calculada a partir da rota limpa
- `CrudListPage` navega para `create` e `edit`
- `CrudEditPage` decide entre criar e editar usando o `id` da rota

## Permissões usadas

- `view`
- `create`
- `edit`
- `delete`

## Regra prática

Se a rota do model mudar, a documentação de permissões e o backend precisam continuar alinhados com ela.
