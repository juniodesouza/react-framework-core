# Modelos

Um model descreve a entidade que o framework consegue listar, editar e validar.

## O que contém um model

- `label`: nome exibido no título e em textos da interface
- `route`: rota base usada em listagem, edição, filtros e permissões
- `settings`: flags de criação, edição e exclusão
- `fields`: definição tipada de cada campo

## Como pensar o model

O model é a fonte de verdade do CRUD. A partir dele o framework sabe:

- quais campos aparecem no formulário
- quais campos entram na listagem
- quais campos podem virar filtro
- qual tipo de input usar em cada caso
- quais valores o TypeScript aceita para cada propriedade

## Fluxo de uso

1. declarar o tipo do model
2. criar o objeto com `defineModel`
3. consumir o model em `CrudListPage`, `CrudEditPage`, `CrudListTab` ou `CrudEditTab`
