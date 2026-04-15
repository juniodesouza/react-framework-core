# Campo Date

O campo `date` é usado para entrada de datas com validação e formatação automática.

## Configuração Básica

```ts
birthDate: {
   label: 'Data de Nascimento',
   type: 'date',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      placeholder: 'Selecione a data'
   }
}
```

## Propriedades Disponíveis

### Propriedades Básicas

- **`require`** (obrigatório): Define se o campo é obrigatório
- **`placeholder`**: Texto exibido quando nenhuma data está selecionada
- **`minDate`**: Data mínima permitida
- **`maxDate`**: Data máxima permitida

## Exemplos Práticos

### Data de Nascimento

```ts
birthDate: {
   label: 'Data de Nascimento',
   type: 'date',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      placeholder: 'Selecione a data de nascimento',
      maxDate: new Date() // Não pode ser no futuro
   }
}
```

### Data de Início

```ts
startDate: {
   label: 'Data de Início',
   type: 'date',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      placeholder: 'Selecione a data de início',
      minDate: new Date() // Não pode ser no passado
   }
}
```

### Data de Vencimento

```ts
dueDate: {
   label: 'Data de Vencimento',
   type: 'date',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      placeholder: 'Selecione a data de vencimento',
      minDate: new Date() // Não pode ser no passado
   }
}
```

### Período de Validade

```ts
validFrom: {
   label: 'Válido de',
   type: 'date',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      placeholder: 'Data inicial',
      minDate: new Date()
   }
},

validUntil: {
   label: 'Válido até',
   type: 'date',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      placeholder: 'Data final',
      minDate: new Date()
   }
}
```

### Data de Contratação

```ts
hireDate: {
   label: 'Data de Contratação',
   type: 'date',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      placeholder: 'Selecione a data de contratação',
      maxDate: new Date() // Não pode ser no futuro
   }
}
```

### Data de Evento

```ts
eventDate: {
   label: 'Data do Evento',
   type: 'date',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      placeholder: 'Selecione a data do evento',
      minDate: new Date() // Eventos futuros
   }
}
```

## Comportamentos Especiais

### Seletor de Data

- Interface visual com calendário
- Navegação por mês/ano
- Seleção rápida de datas comuns

### Validação de Faixa

- **`minDate`**: Impede seleção de datas anteriores
- **`maxDate`**: Impede seleção de datas posteriores
- Validação em tempo real

### Formatação Automática

- Formato brasileiro (DD/MM/AAAA)
- Validação de data válida
- Tratamento de anos bissextos

## Validações Automáticas

### Validação de Data Válida

```ts
// Exemplo com validação de data válida
appointmentDate: {
   label: 'Data do Agendamento',
   type: 'date',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      minDate: new Date(), // Apenas datas futuras
      maxDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000) // Máximo 1 ano
   }
}
```

### Validação de Período

```ts
// Exemplo com validação de período
contractStart: {
   label: 'Início do Contrato',
   type: 'date',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      minDate: new Date() // Não pode ser no passado
   }
},

contractEnd: {
   label: 'Fim do Contrato',
   type: 'date',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      minDate: new Date() // Não pode ser no passado
   }
}
```

## Casos de Uso Comuns

### Formulários de Cadastro

```ts
// Dados pessoais
birthDate: {
   label: 'Data de Nascimento',
   type: 'date',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      maxDate: new Date() // Não pode ser no futuro
   }
}
```

### Contratos e Documentos

```ts
// Contratos
contractDate: {
   label: 'Data do Contrato',
   type: 'date',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      maxDate: new Date() // Contratos não podem ser futuros
   }
}
```

### Eventos e Agendamentos

```ts
// Eventos
eventDate: {
   label: 'Data do Evento',
   type: 'date',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      minDate: new Date() // Eventos futuros
   }
}
```

### Relatórios e Períodos

```ts
// Períodos de relatório
reportStart: {
   label: 'Início do Período',
   type: 'date',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      maxDate: new Date() // Não pode ser no futuro
   }
},

reportEnd: {
   label: 'Fim do Período',
   type: 'date',
   config: {
      edit: true,
      list: true,
      require: true,
      size: 6,
      maxDate: new Date() // Não pode ser no futuro
   }
}
```

## Integração com APIs

O campo retorna um objeto `Date`. Para exibir com formatação na listagem:

```tsx
// Formatador para exibir data formatada
setFieldFormatter('birthDate', (value) => {
   return new Date(value).toLocaleDateString('pt-BR')
})

// Formatador para exibir data com idade
setFieldFormatter('birthDate', (value) => {
   const birthDate = new Date(value)
   const today = new Date()
   const age = today.getFullYear() - birthDate.getFullYear()

   return (
      <div>
         <div>{birthDate.toLocaleDateString('pt-BR')}</div>
         <div className="text-sm text-gray-500">{age} anos</div>
      </div>
   )
})

// Formatador para exibir data com status
setFieldFormatter('dueDate', (value) => {
   const dueDate = new Date(value)
   const today = new Date()
   const isOverdue = dueDate < today

   return (
      <span className={isOverdue ? 'text-red-600' : 'text-green-600'}>
         {dueDate.toLocaleDateString('pt-BR')}
         {isOverdue && ' (Vencido)'}
      </span>
   )
})
```

## Dicas de Uso

### Definição de Faixas

- Use `minDate` para datas que não podem ser no passado
- Use `maxDate` para datas que não podem ser no futuro
- Considere o contexto de negócio para definir faixas

### Experiência do Usuário

- Use `placeholder` descritivo
- Forneça feedback visual para validações
- Considere usar campos relacionados para validação cruzada

### Performance

- Campos de data são eficientes para filtros
- Use formatação adequada na listagem
- Considere timezone para aplicações globais

## Limitações

- Apenas datas (não horas)
- Para data e hora, use o campo `datetime`
- Validação de timezone pode ser necessária
- Formato de exibição é baseado na localização do usuário

## Exemplo Completo

```ts
// Modelo com múltiplos campos de data
export const EventModel = defineModel<Event>({
   label: 'Eventos',
   route: 'events',
   settings: { create: true, edit: true, delete: true },
   fields: {
      name: {
         label: 'Nome do Evento',
         type: 'string',
         config: {
            edit: true,
            list: true,
            require: true,
            size: 8,
         },
      },
      startDate: {
         label: 'Data de Início',
         type: 'date',
         config: {
            edit: true,
            list: true,
            require: true,
            size: 4,
            minDate: new Date(), // Eventos futuros
         },
      },
      endDate: {
         label: 'Data de Fim',
         type: 'date',
         config: {
            edit: true,
            list: true,
            require: true,
            size: 4,
            minDate: new Date(), // Eventos futuros
         },
      },
      registrationDeadline: {
         label: 'Prazo de Inscrição',
         type: 'date',
         config: {
            edit: true,
            list: true,
            require: true,
            size: 4,
            minDate: new Date(), // Prazos futuros
         },
      },
   },
})
```
