# Visão Geral

O framework de CRUD padroniza a criação de páginas de listagem, edição e tabulação a partir de um `model` tipado.

## O que ele entrega

- páginas prontas para listagem e edição
- formulário gerado a partir da definição do model
- validação integrada via `react-hook-form` e `zod`
- paginação, busca, filtros e ações em tabela
- customização por hooks de contexto

## Fluxo mental

1. você define um `ModelConfig`
2. você renderiza `CrudListPage` ou `CrudEditPage`
3. você usa `useCrudList`, `useCrudEdit` ou `useCrudLayout` para customizar a tela
4. o framework chama a API, valida dados e controla navegação

## O que está fora do escopo

- implementação interna dos inputs
- validações internas arquivo a arquivo
- componentes auxiliares usados só por dentro do framework
- detalhes de infraestrutura não consumidos externamente
