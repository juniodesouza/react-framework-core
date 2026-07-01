# Setup

Antes de usar o framework, o app precisa fornecer alguns contratos que ele assume como existentes.

## Dependências externas

- `CrudProvider` com uma instância de `Axios`
- `AuthProvider` com `hasPermission`
- `react-router-dom` para navegação e params
- `@tanstack/react-query` para fetch e cache
- serviço de API no formato esperado pelo projeto

## O que o framework espera

- rotas de modelo consistentes com permissões
- endpoints com retorno paginado em listagem
- `id`, `createdAt` e `updatedAt` nas respostas de edição
- convenção de query params em listagem
