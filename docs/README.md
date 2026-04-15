# Framework de CRUD - Documentação

Este diretório contém a documentação completa do framework de CRUD, organizada por componentes e funcionalidades.

## 📚 Índice da Documentação

### 🏗️ [Componentes Principais](./components/)

- **[CrudListPage](./components/crud-list-page.md)** - Páginas de listagem
- **[CrudEditPage](./components/crud-edit-page.md)** - Páginas de edição
- **[CrudListTab](./components/crud-list-tab.md)** - Abas de listagem
- **[CrudEditTab](./components/crud-edit-tab.md)** - Abas de edição
- **[DataTable](./components/data-table.md)** - Tabela de dados avançada

### 🎯 [Tipos de Campo](./field-types/)

- **[String](./field-types/string.md)** - Campos de texto
- **[Number](./field-types/number.md)** - Campos numéricos
- **[Password](./field-types/password.md)** - Campos de senha
- **[Select](./field-types/select.md)** - Campos de seleção
- **[Autocomplete](./field-types/autocomplete.md)** - Campos de autocompletar
- **[Boolean](./field-types/boolean.md)** - Campos booleanos
- **[Date](./field-types/date.md)** - Campos de data
- **[Time](./field-types/time.md)** - Campos de hora
- **[Float](./field-types/float.md)** - Campos decimais
- **[Currency](./field-types/currency.md)** - Campos monetários
- **[Textarea](./field-types/textarea.md)** - Campos de texto longo
- **[TextEditor](./field-types/texteditor.md)** - Editores de texto rico
- **[File](./field-types/file.md)** - Campos de arquivo

### 🔧 [Hooks e Contextos](./hooks/)

- **[useCrudList](./hooks/use-crud-list.md)** - Hook para listagens
- **[useCrudEdit](./hooks/use-crud-edit.md)** - Hook para edição
- **[useDataTable](./hooks/use-data-table.md)** - Hook para tabelas

### ⚙️ [Configuração e Validação](./configuration/)

- **[Definindo Modelos](./configuration/defining-models.md)** - Como criar modelos
- **[Validações](./configuration/validations.md)** - Sistema de validação
- **[Permissões](./configuration/permissions.md)** - Controle de acesso

### 📖 [Guias e Exemplos](./guides/)

- **[Guia de Início Rápido](./guides/quick-start.md)** - Primeiros passos
- **[Criando um CRUD Completo](./guides/creating-crud.md)** - Exemplo prático
- **[CRUD com Abas](./guides/crud-with-tabs.md)** - Formulários complexos
- **[Ações Personalizadas](./guides/custom-actions.md)** - Botões e ações
- **[Formatadores de Campo](./guides/field-formatters.md)** - Formatação customizada

## 🚀 Início Rápido

Para começar a usar o framework, consulte o [Guia de Início Rápido](./guides/quick-start.md).

## 📋 Visão Geral

O framework de CRUD é uma camada de abstração que padroniza a criação de telas de cadastro e listagem, evitando repetição de código. Os componentes fazem integração automática com o serviço de API e trazem validação via **React Hook Form** e **Zod**.

### Principais Funcionalidades

- ✅ **Formulários automáticos** baseados em modelos
- ✅ **Listagens com paginação** e busca
- ✅ **Validação integrada** com Zod
- ✅ **Sistema de permissões** automático
- ✅ **Ações personalizadas** na toolbar e linhas
- ✅ **Formatadores de campo** customizáveis
- ✅ **Suporte a abas** para formulários complexos
- ✅ **Upload de arquivos** com preview e recorte
- ✅ **13 tipos de campo** diferentes

## 🔗 Links Úteis

- [Exemplos de Modelos](../examples/) - Modelos prontos para usar
- [API Reference](./api/) - Documentação técnica da API
- [Changelog](./changelog.md) - Histórico de mudanças
