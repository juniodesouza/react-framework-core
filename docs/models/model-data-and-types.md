# ModelData e Tipos

O framework usa tipagem forte para mapear o tipo de cada campo à forma de dado correspondente.

## Tipos principais

- `Field`
- `Fields`
- `FieldTypeMap`
- `ModelData`
- `ReferencesTypes`

## Por que isso importa

Esses tipos permitem que hooks como `useCrudEdit` e `useCrudList` sejam usados com segurança no TypeScript, sem perder o tipo do valor de cada campo.

## Mapeamento prático

- `string` -> `string | null`
- `number` -> `number | null`
- `boolean` -> `boolean | null`
- `date` -> `Date | null`
- `autocomplete` -> objeto com `id`, `label` e campos extras
- `checkbox` -> `string[] | null`

## Exemplo

```ts
type ClientData = ModelData<typeof ClientModel>

function updateClient(data: ClientData) {
  console.log(data.name)
}
```
