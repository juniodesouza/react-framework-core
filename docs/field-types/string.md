# Campo String

O campo `string` é usado para entrada de texto simples e oferece várias opções de validação e formatação.

## Configuração Básica

```ts
name: {
   label: 'Nome',
   type: 'string',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      placeholder: 'Digite o nome'
   }
}
```

## Propriedades Disponíveis

### Propriedades Básicas

- **`require`** (obrigatório): Define se o campo é obrigatório
- **`placeholder`**: Texto exibido quando o campo está vazio
- **`suffix`**: Texto exibido após o valor (ex: "kg", "cm")
- **`charCount`**: Exibe contador de caracteres
- **`maxLength`**: Limite máximo de caracteres
- **`search`**: Permite busca por este campo na listagem

### Tipos de Validação (`inputType`)

#### Validações Pré-definidas

```ts
// E-mail
email: {
   label: 'E-mail',
   type: 'string',
   config: {
      require: true,
      inputType: 'email'
   }
}

// CPF
cpf: {
   label: 'CPF',
   type: 'string',
   config: {
      require: true,
      inputType: 'cpf'
   }
}

// CNPJ
cnpj: {
   label: 'CNPJ',
   type: 'string',
   config: {
      require: true,
      inputType: 'cnpj'
   }
}

// Documento (CPF ou CNPJ)
document: {
   label: 'Documento',
   type: 'string',
   config: {
      require: true,
      inputType: 'document'
   }
}

// Telefone
phone: {
   label: 'Telefone',
   type: 'string',
   config: {
      require: true,
      inputType: 'phone'
   }
}

// CEP
cep: {
   label: 'CEP',
   type: 'string',
   config: {
      require: true,
      inputType: 'cep'
   }
}

// URL
url: {
   label: 'Website',
   type: 'string',
   config: {
      require: false,
      inputType: 'url'
   }
}

// Multilíngue
description: {
   label: 'Descrição',
   type: 'string',
   config: {
      require: true,
      inputType: 'multilanguage'
   }
}
```

#### Máscara Personalizada

```ts
// Máscara customizada
plate: {
   label: 'Placa do Veículo',
   type: 'string',
   config: {
      require: true,
      inputType: 'custom',
      mask: 'aaa-9999' // Ex: ABC-1234
   }
}

// Data com máscara
birthDate: {
   label: 'Data de Nascimento',
   type: 'string',
   config: {
      require: true,
      inputType: 'custom',
      mask: '99/99/9999' // Ex: 12/05/1990
   }
}
```

### Padrões de Máscara

- **`9`** → Apenas números (0-9)
- **`a`** → Apenas letras (a-z, A-Z)
- **`*`** → Números e letras (0-9, a-z, A-Z)

**Exemplos de máscaras:**

- `"aaa-9999"` → Aceita `"ABC-1234"`
- `"99/99/9999"` → Aceita `"12/05/2024"`
- `"999.999.999-99"` → Aceita `"123.456.789-00"`
- `"(99) 99999-9999"` → Aceita `"(11) 99999-9999"`

## Exemplos Práticos

### Campo de Nome Simples

```ts
name: {
   label: 'Nome Completo',
   type: 'string',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 12,
      placeholder: 'Digite o nome completo',
      charCount: true,
      maxLength: 100
   }
}
```

### Campo de E-mail com Validação

```ts
email: {
   label: 'E-mail',
   type: 'string',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      inputType: 'email',
      placeholder: 'exemplo@email.com'
   }
}
```

### Campo de Telefone com Máscara

```ts
phone: {
   label: 'Telefone',
   type: 'string',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 4,
      inputType: 'custom',
      mask: '(99) 99999-9999',
      placeholder: '(11) 99999-9999'
   }
}
```

### Campo de CEP com Busca Automática

```ts
zipCode: {
   label: 'CEP',
   type: 'string',
   config: {
      edit: true,
      list: false,
      require: true,
      size: 3,
      inputType: 'cep',
      placeholder: '00000-000'
   }
}
```

### Campo de URL

```ts
website: {
   label: 'Website',
   type: 'string',
   config: {
      edit: true,
      list: true,
      require: false,
      size: 6,
      inputType: 'url',
      placeholder: 'https://www.exemplo.com'
   }
}
```

## Comportamentos Especiais

### Contador de Caracteres

Quando `charCount: true` é definido, o campo exibe um contador no formato "atual/máximo" no canto inferior direito.

### Validação de E-mail

O campo com `inputType: 'email'` valida automaticamente o formato do e-mail e pode sugerir correções.

### Busca Automática de CEP

O campo com `inputType: 'cep'` pode ser configurado para buscar automaticamente o endereço quando um CEP válido é inserido.

### Multilíngue

O campo com `inputType: 'multilanguage'` permite entrada de texto em múltiplos idiomas com validação específica.

## Validações Automáticas

- **E-mail**: Formato válido de e-mail
- **CPF**: Algoritmo de validação do CPF
- **CNPJ**: Algoritmo de validação do CNPJ
- **Telefone**: Formato brasileiro de telefone
- **CEP**: Formato brasileiro de CEP
- **URL**: Formato válido de URL
- **Cor**: Formato hexadecimal válido
