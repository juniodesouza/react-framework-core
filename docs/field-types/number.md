# Campo Number

O campo `number` é usado para entrada de números inteiros com validação e formatação automática.

## Configuração Básica

```ts
age: {
   label: 'Idade',
   type: 'number',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 4,
      placeholder: 'Digite a idade'
   }
}
```

## Propriedades Disponíveis

### Propriedades Básicas

- **`require`** (obrigatório): Define se o campo é obrigatório
- **`placeholder`**: Texto exibido quando o campo está vazio
- **`suffix`**: Texto exibido após o valor (ex: "anos", "unidades")
- **`min`**: Valor mínimo permitido
- **`max`**: Valor máximo permitido

## Exemplos Práticos

### Campo de Idade

```ts
age: {
   label: 'Idade',
   type: 'number',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 4,
      placeholder: 'Digite a idade',
      min: 0,
      max: 120,
      suffix: 'anos'
   }
}
```

### Campo de Quantidade

```ts
quantity: {
   label: 'Quantidade',
   type: 'number',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 3,
      placeholder: '0',
      min: 0,
      suffix: 'unidades'
   }
}
```

### Campo de Código

```ts
code: {
   label: 'Código',
   type: 'number',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 4,
      placeholder: 'Digite o código',
      min: 1
   }
}
```

### Campo de Prioridade

```ts
priority: {
   label: 'Prioridade',
   type: 'number',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 3,
      placeholder: '1',
      min: 1,
      max: 10,
      suffix: 'de 10'
   }
}
```

### Campo de Estoque

```ts
stock: {
   label: 'Estoque',
   type: 'number',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 4,
      placeholder: '0',
      min: 0,
      suffix: 'itens'
   }
}
```

### Campo de Limite

```ts
limit: {
   label: 'Limite',
   type: 'number',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 4,
      placeholder: 'Digite o limite',
      min: 0,
      suffix: 'usuários'
   }
}
```

## Comportamentos Especiais

### Validação de Faixa

- **`min`**: Impede valores menores que o mínimo
- **`max`**: Impede valores maiores que o máximo
- Validação em tempo real durante a digitação

### Formatação Automática

- Apenas números são aceitos
- Formatação automática com separadores de milhares
- Suporte a valores negativos quando `min` não é definido

### Suffix Visual

O `suffix` é exibido após o valor para dar contexto:

- "anos" para idade
- "unidades" para quantidade
- "itens" para estoque

## Validações Automáticas

### Validação de Tipo

- Apenas números inteiros são aceitos
- Valores decimais são rejeitados
- Caracteres especiais são filtrados

### Validação de Faixa

```ts
// Exemplo com validação de faixa
score: {
   label: 'Pontuação',
   type: 'number',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 4,
      min: 0,    // Mínimo 0
      max: 100,  // Máximo 100
      suffix: 'pontos'
   }
}
```

### Validação de Obrigatoriedade

```ts
// Campo obrigatório
requiredField: {
   label: 'Campo Obrigatório',
   type: 'number',
   config: {
      edit: true,
      list: true,
      require: true, // Obrigatório
      size: 4
   }
}

// Campo opcional
optionalField: {
   label: 'Campo Opcional',
   type: 'number',
   config: {
      edit: true,
      list: true,
      require: false, // Opcional
      size: 4
   }
}
```

## Casos de Uso Comuns

### Formulários de Cadastro

```ts
// Dados pessoais
age: {
   label: 'Idade',
   type: 'number',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 4,
      min: 0,
      max: 120,
      suffix: 'anos'
   }
}
```

### Controle de Estoque

```ts
// Produtos
stock: {
   label: 'Estoque',
   type: 'number',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 4,
      min: 0,
      suffix: 'unidades'
   }
}
```

### Configurações de Sistema

```ts
// Limites
maxUsers: {
   label: 'Máximo de Usuários',
   type: 'number',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 4,
      min: 1,
      max: 1000,
      suffix: 'usuários'
   }
}
```

### Avaliações e Pontuações

```ts
// Sistema de pontuação
rating: {
   label: 'Avaliação',
   type: 'number',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 3,
      min: 1,
      max: 5,
      suffix: 'estrelas'
   }
}
```

## Integração com APIs

O campo retorna um número inteiro. Para exibir com formatação na listagem:

```tsx
// Formatador para exibir com suffix
setFieldFormatter('age', (value) => {
   return `${value} anos`
})

// Formatador para exibir com formatação de milhares
setFieldFormatter('quantity', (value) => {
   return value.toLocaleString('pt-BR')
})

// Formatador para exibir com cores baseadas no valor
setFieldFormatter('stock', (value) => {
   const color =
      value > 10
         ? 'text-green-600'
         : value > 0
           ? 'text-yellow-600'
           : 'text-red-600'

   return <span className={color}>{value} unidades</span>
})
```

## Dicas de Uso

### Definição de Faixas

- Sempre defina `min` e `max` quando possível
- Use valores realistas para as faixas
- Considere o contexto de uso do campo

### Experiência do Usuário

- Use `placeholder` descritivo
- Adicione `suffix` para dar contexto
- Forneça feedback visual para validações

### Performance

- Campos numéricos são mais eficientes que strings
- Validação em tempo real melhora a UX
- Use formatação adequada na listagem

## Limitações

- Apenas números inteiros (não decimais)
- Para decimais, use o campo `float`
- Para valores monetários, use o campo `currency`
- Valores muito grandes podem ter limitações de precisão
