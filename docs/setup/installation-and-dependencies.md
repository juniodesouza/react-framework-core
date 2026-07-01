# Instalação e Dependências

O framework não é um pacote isolado no projeto; ele depende do ambiente já existente no app.

## Dependências obrigatórias

- `react`
- `react-router-dom`
- `react-hook-form`
- `zod`
- `@tanstack/react-query`
- `axios`
- `lucide-react`

## Integrações do projeto

- `src/services/api.service.ts` para acesso HTTP
- `src/contexts/auth.context.tsx` para permissões
- `src/hooks/use-toast` para feedback visual
- componentes de UI do design system local
