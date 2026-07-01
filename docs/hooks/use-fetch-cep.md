# useFetchCep

Hook dedicado para consultar informações de CEP.

## Assinatura

```ts
useFetchCep(cep, enabled?)
```

## Regra

Só executa quando o CEP contém 8 dígitos numéricos.

## Como usar

```tsx
const { data, isLoading } = useFetchCep('12345-678', true)
```

## Detalhes

`cep`
: Valor bruto ou formatado do CEP.

`enabled?`
: Permite bloquear a execução mesmo com CEP válido.
