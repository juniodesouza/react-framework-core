# Limitações Conhecidas

Algumas limitações precisam ser conhecidas antes de adotar o framework em uma tela.

## Limitações atuais

- `CrudTabs` depende da ordem das chaves do objeto de tabs
- `checkbox` salva array de strings e não objetos
- `autocomplete` depende de endpoint específico por campo
- `file` assume storage compatível com o padrão do projeto
- `texteditor` depende do `quill` e de upload de imagem para o storage
- `useCrudEdit` e `useCrudList` funcionam dentro do contexto correto; fora dele lançam erro

## Regra prática

Se a tela foge muito do CRUD padrão, provavelmente vale compor com componentes menores em vez de forçar a página pronta.
